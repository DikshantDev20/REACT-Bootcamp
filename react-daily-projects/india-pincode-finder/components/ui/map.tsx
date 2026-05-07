"use client";

import * as React from "react";
import { MapPin, Plus, Minus, Compass, Locate, Maximize2, Minimize2, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useMapsStore } from "@/store/map-store";

/** Minimal map instance interface for 3D / Reset controls (maplibre-gl compatible) */
export interface MapInstance {
  getPitch(): number;
  getBearing(): number;
  easeTo(options: { pitch?: number; bearing?: number; duration?: number }): void;
}

type MapContextValue = {
  map: MapInstance | null;
  isLoaded: boolean;
  setMap: (map: MapInstance | null) => void;
  mapContainerRef: React.MutableRefObject<HTMLDivElement | null>;
  setMapContainer: (el: HTMLDivElement | null) => void;
};

const MapContext = React.createContext<MapContextValue | null>(null);

export function MapProvider({ children }: { children: React.ReactNode }) {
  const [map, setMap] = React.useState<MapInstance | null>(null);
  const mapContainerRef = React.useRef<HTMLDivElement | null>(null);
  const setMapContainer = React.useCallback((el: HTMLDivElement | null) => {
    mapContainerRef.current = el;
  }, []);
  const value = React.useMemo<MapContextValue>(
    () => ({ map, isLoaded: !!map, setMap, mapContainerRef, setMapContainer }),
    [map, setMapContainer]
  );
  return <MapContext.Provider value={value}>{children}</MapContext.Provider>;
}

export function useMap(): MapContextValue {
  const ctx = React.useContext(MapContext);
  if (!ctx) {
    return {
      map: null,
      isLoaded: false,
      setMap: () => {},
      mapContainerRef: { current: null },
      setMapContainer: () => {},
    };
  }
  return ctx;
}

/** Use inside MapProvider to register the map instance (e.g. from PincodeMapView). */
export function useSetMap(): (map: MapInstance | null) => void {
  const ctx = React.useContext(MapContext);
  return ctx ? ctx.setMap : () => {};
}

/**
 * Wrapper for map container. Use as the outer wrapper when you need to
 * pair the map with MapPopup (e.g. full viewport map with z-index).
 */
export function Map({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("relative w-full h-full", className)} {...props}>
      {children}
    </div>
  );
}

export interface MapPopupProps {
  /** 6-digit pincode */
  pincode: string;
  /** District name */
  district: string;
  /** City / block / taluka */
  city: string;
  className?: string;
}

/**
 * Popup content shown at the searched location on the map.
 * Displays pincode, district, and city with a simple entrance animation.
 */
export function MapPopup({ pincode, district, city, className }: MapPopupProps) {
  return (
    <div
      className={cn(
        "animate-in fade-in zoom-in-95 duration-300 rounded-lg border bg-background/95 shadow-lg p-3 min-w-[180px] backdrop-blur-sm",
        "border-border text-foreground",
        className
      )}
      role="dialog"
      aria-label="Location details"
    >
      <div className="flex items-center gap-2 mb-2 text-primary">
        <MapPin className="size-4 shrink-0" aria-hidden />
        <span className="font-semibold text-sm">Location</span>
      </div>
      <dl className="space-y-1.5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Pincode</dt>
          <dd className="font-medium tabular-nums">{pincode}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">District</dt>
          <dd className="font-medium">{district}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">City / Block</dt>
          <dd className="font-medium">{city}</dd>
        </div>
      </dl>
    </div>
  );
}

/**
 * Popup content for the user's current location (from fingerprint/geo).
 */
export function CurrentLocationPopup({ className }: { className?: string } = {}) {
  return (
    <div
      className={cn(
        "animate-in fade-in zoom-in-95 duration-300 rounded-lg border bg-background/95 shadow-lg p-3 min-w-[160px] backdrop-blur-sm",
        "border-border text-foreground",
        className
      )}
      role="dialog"
      aria-label="Current location"
    >
      <div className="flex items-center gap-2 text-primary">
        <Navigation className="size-4 shrink-0" aria-hidden />
        <span className="font-semibold text-sm">Current location</span>
      </div>
      <p className="text-xs text-muted-foreground mt-1">You are here</p>
    </div>
  );
}

export interface MapControlsProps {
  position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
  showZoom?: boolean;
  showCompass?: boolean;
  showLocate?: boolean;
  showFullscreen?: boolean;
  className?: string;
}

/**
 * Map controls: zoom, compass (reset bearing), locate, fullscreen.
 * Must be used inside MapProvider. Renders at the given position (default bottom-right).
 */
export function MapControls({
  position = "bottom-right",
  showZoom = true,
  showCompass = true,
  showLocate = true,
  showFullscreen = true,
  className,
}: MapControlsProps) {
  const { map, isLoaded, mapContainerRef } = useMap();
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  const positionClasses = {
    "bottom-right": "bottom-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "top-right": "top-4 right-4",
    "top-left": "top-4 left-4",
  };

  const handleFullscreen = () => {
    const el = mapContainerRef.current ?? document.documentElement;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().then(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false));
    }
  };

  React.useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  if (!isLoaded && !showZoom && !showLocate) return null;

  return (
    <div
      className={cn(
        "absolute z-10 flex flex-col gap-2 rounded-lg border bg-background/95 shadow-lg overflow-hidden",
        positionClasses[position],
        className
      )}
    >
      {showZoom && (
        <div className="flex flex-col border-b last:border-b-0">
          <ZoomControls />
        </div>
      )}
      {showCompass && isLoaded && (
        <Button
          variant="ghost"
          size="icon"
          className="rounded-none size-10"
          onClick={() => map?.easeTo({ bearing: 0, pitch: 0, duration: 500 })}
          title="Reset north"
        >
          <Compass className="size-4" />
        </Button>
      )}
      {showLocate && <LocateControl />}
      {showFullscreen && (
        <Button
          variant="ghost"
          size="icon"
          className="rounded-none size-10"
          onClick={handleFullscreen}
          title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
        </Button>
      )}
    </div>
  );
}

function ZoomControls() {
  const mapZoom = useMapsStore((s) => s.mapZoom);
  const setMapZoom = useMapsStore((s) => s.setMapZoom);
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-none size-10 border-b"
        onClick={() => setMapZoom(Math.min(mapZoom + 1, 18))}
        title="Zoom in"
      >
        <Plus className="size-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-none size-10"
        onClick={() => setMapZoom(Math.max(mapZoom - 1, 2))}
        title="Zoom out"
      >
        <Minus className="size-4" />
      </Button>
    </>
  );
}

function LocateControl() {
  const setMapCenter = useMapsStore((s) => s.setMapCenter);
  const setMapZoom = useMapsStore((s) => s.setMapZoom);
  const setUserLocation = useMapsStore((s) => s.setUserLocation);
  const userLocation = useMapsStore((s) => s.userLocation);

  const getLocationFromIP = React.useCallback(async (): Promise<{ lat: number; lng: number } | null> => {
    try {
      const res = await fetch("https://ipapi.co/json/");
      const data = await res.json();
      if (data.latitude != null && data.longitude != null) return { lat: data.latitude, lng: data.longitude };
      return null;
    } catch {
      return null;
    }
  }, []);

  const handleLocate = React.useCallback(() => {
    if (userLocation) {
      setMapCenter(userLocation);
      setMapZoom(15);
      return;
    }
    const tryIP = async () => {
      const loc = await getLocationFromIP();
      if (loc) {
        setUserLocation(loc);
        setMapCenter(loc);
        setMapZoom(15);
      }
    };
    if (!("geolocation" in navigator)) {
      tryIP();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(loc);
        setMapCenter(loc);
        setMapZoom(15);
      },
      tryIP,
      { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 }
    );
  }, [userLocation, setMapCenter, setMapZoom, setUserLocation, getLocationFromIP]);

  return (
    <Button
      variant="ghost"
      size="icon"
      className="rounded-none size-10"
      onClick={handleLocate}
      title="Locate me"
    >
      <Locate className="size-4" />
    </Button>
  );
}
