"use client";

import * as React from "react";
import { createRoot } from "react-dom/client";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useTheme } from "next-themes";
import { MapPopup, CurrentLocationPopup, useSetMap, useMap } from "@/components/ui/map";
import { useMapsStore } from "@/store/map-store";

const MAP_STYLES: Record<string, string> = {
  default_light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
  default_dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
  streets: "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json",
  outdoors: "https://tiles.stadiamaps.com/styles/outdoors.json",
  satellite: "https://tiles.stadiamaps.com/styles/alidade_satellite.json",
};

function drawRoute(map: maplibregl.Map, coordinates: [number, number][]) {
  const doDraw = () => {
    try {
      if (map.getLayer("pincode-route-line")) map.removeLayer("pincode-route-line");
      if (map.getLayer("pincode-route-line-outline")) map.removeLayer("pincode-route-line-outline");
      if (map.getSource("pincode-route")) map.removeSource("pincode-route");
    } catch {
      // Layers/source may not exist
    }

    map.addSource("pincode-route", {
      type: "geojson",
      data: {
        type: "Feature",
        properties: {},
        geometry: { type: "LineString", coordinates },
      },
    });
    map.addLayer({
      id: "pincode-route-line-outline",
      type: "line",
      source: "pincode-route",
      layout: { "line-join": "round", "line-cap": "round" },
      paint: { "line-color": "#1d4ed8", "line-width": 8, "line-opacity": 0.4 },
    });
    map.addLayer({
      id: "pincode-route-line",
      type: "line",
      source: "pincode-route",
      layout: { "line-join": "round", "line-cap": "round" },
      paint: { "line-color": "#3b82f6", "line-width": 4, "line-opacity": 1 },
    });
  };

  if (map.isStyleLoaded && map.isStyleLoaded()) {
    doDraw();
  } else {
    map.once("load", doDraw);
  }
}

export function PincodeMapView() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const mapRef = React.useRef<maplibregl.Map | null>(null);
  const isAnimatingRef = React.useRef(false);
  const routeDataRef = React.useRef<[number, number][] | null>(null);
  const popupRef = React.useRef<maplibregl.Popup | null>(null);
  const popupRootRef = React.useRef<ReturnType<typeof createRoot> | null>(null);
  const userLocationPopupRef = React.useRef<maplibregl.Popup | null>(null);
  const userLocationPopupRootRef = React.useRef<ReturnType<typeof createRoot> | null>(null);
  const locationMarkersRef = React.useRef<maplibregl.Marker[]>([]);
  const { resolvedTheme } = useTheme();

  const mapCenter = useMapsStore((s) => s.mapCenter);
  const mapZoom = useMapsStore((s) => s.mapZoom);
  const setMapCenter = useMapsStore((s) => s.setMapCenter);
  const setMapZoom = useMapsStore((s) => s.setMapZoom);
  const userLocation = useMapsStore((s) => s.userLocation);
  const pincodeRouteDestination = useMapsStore((s) => s.pincodeRouteDestination);
  const pincodePopup = useMapsStore((s) => s.pincodePopup);
  const locationSearchResults = useMapsStore((s) => s.locationSearchResults);
  const setPincodePopup = useMapsStore((s) => s.setPincodePopup);
  const mapStyle = useMapsStore((s) => s.mapStyle);
  const setMap = useSetMap();
  const { setMapContainer } = useMap();

  const getMapStyleUrl = React.useCallback(() => {
    if (mapStyle === "default") {
      return resolvedTheme === "dark" ? MAP_STYLES.default_dark : MAP_STYLES.default_light;
    }
    return MAP_STYLES[mapStyle] ?? MAP_STYLES.default_light;
  }, [mapStyle, resolvedTheme]);

  React.useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: getMapStyleUrl(),
      center: [mapCenter.lng, mapCenter.lat],
      zoom: mapZoom,
      minZoom: 2,
      maxZoom: 18,
      attributionControl: false,
    });

    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-right"
    );

    map.on("moveend", () => {
      if (isAnimatingRef.current) {
        isAnimatingRef.current = false;
        return;
      }
      const center = map.getCenter();
      const zoom = map.getZoom();
      setMapCenter({ lat: center.lat, lng: center.lng });
      setMapZoom(zoom);
    });

    mapRef.current = map;
    setMap(map);

    return () => {
      setMap(null);
      map.remove();
      mapRef.current = null;
    };
  }, [setMap]);

  React.useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setStyle(getMapStyleUrl());
  }, [getMapStyleUrl, mapStyle]);

  React.useEffect(() => {
    if (!userLocation || !pincodeRouteDestination || !mapRef.current) {
      routeDataRef.current = null;
      return;
    }
    const start = `${userLocation.lng},${userLocation.lat}`;
    const end = `${pincodeRouteDestination.lng},${pincodeRouteDestination.lat}`;
    const map = mapRef.current;

    const applyRoute = (coordinates: [number, number][]) => {
      routeDataRef.current = coordinates;
      drawRoute(map, coordinates);
      const bounds = new maplibregl.LngLatBounds();
      bounds.extend([userLocation.lng, userLocation.lat]);
      bounds.extend([pincodeRouteDestination.lng, pincodeRouteDestination.lat]);
      coordinates.forEach((c) => bounds.extend(c));
      isAnimatingRef.current = true;
      map.fitBounds(bounds, { padding: 80 });
    };

    fetch(
      `https://router.project-osrm.org/route/v1/driving/${start};${end}?overview=full&geometries=geojson`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.routes?.[0]?.geometry?.coordinates?.length) {
          const coordinates = data.routes[0].geometry.coordinates as [number, number][];
          applyRoute(coordinates);
        } else {
          // Fallback: straight line when OSRM has no route (e.g. India / overseas)
          const fallbackLine: [number, number][] = [
            [userLocation.lng, userLocation.lat],
            [pincodeRouteDestination.lng, pincodeRouteDestination.lat],
          ];
          applyRoute(fallbackLine);
        }
      })
      .catch(() => {
        // Fallback: straight line on network error or CORS
        const fallbackLine: [number, number][] = [
          [userLocation.lng, userLocation.lat],
          [pincodeRouteDestination.lng, pincodeRouteDestination.lat],
        ];
        applyRoute(fallbackLine);
      });
  }, [userLocation, pincodeRouteDestination]);

  React.useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const clearRoute = () => {
      if (map.getLayer("pincode-route-line")) map.removeLayer("pincode-route-line");
      if (map.getLayer("pincode-route-line-outline")) map.removeLayer("pincode-route-line-outline");
      if (map.getSource("pincode-route")) map.removeSource("pincode-route");
    };
    if (!pincodeRouteDestination) clearRoute();
  }, [pincodeRouteDestination]);

  React.useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    // Remove stale markers whenever result set changes.
    locationMarkersRef.current.forEach((marker) => marker.remove());
    locationMarkersRef.current = [];

    if (!locationSearchResults.length) return;

    locationMarkersRef.current = locationSearchResults.map((item) => {
      const el = document.createElement("button");
      el.type = "button";
      el.title = `${item.name} (${item.pincode})`;
      el.className =
        "h-4 w-4 rounded-full border-2 border-white bg-[#1e9df1] shadow-md";
      el.addEventListener("click", (event) => {
        event.stopPropagation();
        setPincodePopup({
          lngLat: item.coordinates,
          pincode: item.pincode,
          address: {
            state: item.state,
            district: item.district,
            block: item.name,
          },
        });
      });

      return new maplibregl.Marker({ element: el, anchor: "center" })
        .setLngLat([item.coordinates.lng, item.coordinates.lat])
        .addTo(map);
    });

    const bounds = new maplibregl.LngLatBounds();
    locationSearchResults.forEach((item) => {
      bounds.extend([item.coordinates.lng, item.coordinates.lat]);
    });
    if (!bounds.isEmpty()) {
      isAnimatingRef.current = true;
      map.fitBounds(bounds, { padding: 80, maxZoom: 11 });
    }

    return () => {
      locationMarkersRef.current.forEach((marker) => marker.remove());
      locationMarkersRef.current = [];
    };
  }, [locationSearchResults, setPincodePopup]);

  React.useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (popupRef.current) {
      popupRef.current.remove();
      popupRef.current = null;
    }
    if (popupRootRef.current) {
      try {
        popupRootRef.current.unmount();
      } catch {
        // already unmounted
      }
      popupRootRef.current = null;
    }

    if (!pincodePopup) return;

    const { lngLat, pincode, address } = pincodePopup;
    const container = document.createElement("div");
    container.className = "pincode-popup-root";
    const root = createRoot(container);
    popupRootRef.current = root;
    root.render(
      <MapPopup
        pincode={pincode}
        district={address.district}
        city={address.block}
      />
    );

    const popup = new maplibregl.Popup({
      offset: [0, -20],
      closeButton: true,
      closeOnClick: false,
      className: "pincode-map-popup",
      maxWidth: "none",
    })
      .setLngLat([lngLat.lng, lngLat.lat])
      .setDOMContent(container)
      .addTo(map);

    popupRef.current = popup;
    popup.on("close", () => {
      try {
        root.unmount();
      } catch {
        // already unmounted
      }
      popupRootRef.current = null;
      popupRef.current = null;
    });

    return () => {
      popup.remove();
      try {
        root.unmount();
      } catch {
        // already unmounted
      }
      popupRef.current = null;
      popupRootRef.current = null;
    };
  }, [pincodePopup]);

  React.useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (userLocationPopupRef.current) {
      userLocationPopupRef.current.remove();
      userLocationPopupRef.current = null;
    }
    if (userLocationPopupRootRef.current) {
      try {
        userLocationPopupRootRef.current.unmount();
      } catch {
        // already unmounted
      }
      userLocationPopupRootRef.current = null;
    }

    if (!userLocation) return;

    const container = document.createElement("div");
    container.className = "current-location-popup-root";
    const root = createRoot(container);
    userLocationPopupRootRef.current = root;
    root.render(<CurrentLocationPopup />);

    const popup = new maplibregl.Popup({
      offset: [0, -20],
      closeButton: true,
      closeOnClick: false,
      className: "current-location-map-popup",
      maxWidth: "none",
    })
      .setLngLat([userLocation.lng, userLocation.lat])
      .setDOMContent(container)
      .addTo(map);

    userLocationPopupRef.current = popup;
    popup.on("close", () => {
      try {
        root.unmount();
      } catch {
        // already unmounted
      }
      userLocationPopupRootRef.current = null;
      userLocationPopupRef.current = null;
    });

    return () => {
      popup.remove();
      try {
        root.unmount();
      } catch {
        // already unmounted
      }
      userLocationPopupRef.current = null;
      userLocationPopupRootRef.current = null;
    };
  }, [userLocation]);

  React.useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const redrawRoute = () => {
      if (routeDataRef.current) drawRoute(map, routeDataRef.current);
    };
    map.on("load", redrawRoute);
    return () => {
      map.off("load", redrawRoute);
    };
  }, [pincodeRouteDestination]);

  const lastCenterRef = React.useRef({ lat: mapCenter.lat, lng: mapCenter.lng });
  const lastZoomRef = React.useRef(mapZoom);

  React.useEffect(() => {
    if (!mapRef.current) return;

    const centerChanged =
      Math.abs(lastCenterRef.current.lat - mapCenter.lat) > 0.0001 ||
      Math.abs(lastCenterRef.current.lng - mapCenter.lng) > 0.0001;
    const zoomChanged = Math.abs(lastZoomRef.current - mapZoom) > 0.1;

    if (centerChanged || zoomChanged) {
      isAnimatingRef.current = true;
      mapRef.current.flyTo({
        center: [mapCenter.lng, mapCenter.lat],
        zoom: mapZoom,
        essential: true,
      });
      lastCenterRef.current = { lat: mapCenter.lat, lng: mapCenter.lng };
      lastZoomRef.current = mapZoom;
    }
  }, [mapCenter, mapZoom]);

  const setRef = React.useCallback(
    (el: HTMLDivElement | null) => {
      (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
      setMapContainer(el);
    },
    [setMapContainer]
  );

  return (
    <div
      ref={setRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 1 }}
    />
  );
}
