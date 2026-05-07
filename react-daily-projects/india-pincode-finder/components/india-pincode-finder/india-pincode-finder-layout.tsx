"use client";

// import { useMapsStore } from "@/store/maps-store";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Eraser, Eye, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMap } from "@/components/ui/map";
import { cn } from "@/lib/utils";
import userInfo from 'fingerprint-oss';
import { useMapsStore } from "@/store/map-store";

/** Default India overview when user clears search (matches pincode app baseline). */
const DEFAULT_MAP_CENTER = { lat: 20.5937, lng: 78.9629 };
const DEFAULT_MAP_ZOOM = 4;

type LocationResult = {
  name: string;
  district: string;
  state: string;
  pincode: string;
  coordinates: { latitude: number; longitude: number };
};

function sameCoords(
  a: { lat: number; lng: number } | null,
  b: { lat: number; lng: number } | null
): boolean {
  if (!a || !b) return false;
  return Math.abs(a.lat - b.lat) < 1e-6 && Math.abs(a.lng - b.lng) < 1e-6;
}

/** Tabler-style location search icon (circle trigger in input rows). */
function LocationSearchIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M11 16l-1 -2l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-2.916 8.076" />
      <path d="M15 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
      <path d="M20.2 20.2l1.8 1.8" />
    </svg>
  );
}


/** Fingerprint-style geo response from /api/geo */
interface GeoFingerprint {
  location: { latitude: number; longitude: number };
  city?: { name: string };
  postal?: { code: string };
  subdivisions?: Array<{ name: string }>;
}

export default function IndiaPincodeFinderLayout() {
  /** Incremented on Clear so in-flight fetch responses are ignored. */
  const searchGenerationRef = useRef(0);
  const { map } = useMap();

  const [pincode, setPincode] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [address, setAddress] = useState<{
    state: string;
    district: string;
    block: string;
  } | null>(null);
  const [locationResults, setLocationResults] = useState<LocationResult[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const setMapCenter = useMapsStore((s) => s.setMapCenter);
  const setMapZoom = useMapsStore((s) => s.setMapZoom);
  const userLocation = useMapsStore((s) => s.userLocation);
  const pincodeRouteDestination = useMapsStore((s) => s.pincodeRouteDestination);
  const setUserLocation = useMapsStore((s) => s.setUserLocation);
  const setPincodeRouteDestination = useMapsStore((s) => s.setPincodeRouteDestination);
  const setPincodePopup = useMapsStore((s) => s.setPincodePopup);
  const setLocationSearchResults = useMapsStore((s) => s.setLocationSearchResults);

  const handleClear = useCallback(() => {
    searchGenerationRef.current += 1;
    setPincode("");
    setLocationQuery("");
    setAddress(null);
    setLocationResults([]);
    setError("");
    setCoords(null);
    setLoading(false);
    setLocationLoading(false);
    setPincodePopup(null);
    setPincodeRouteDestination(null);
    setLocationSearchResults([]);
    setMapCenter(DEFAULT_MAP_CENTER);
    setMapZoom(DEFAULT_MAP_ZOOM);
    map?.easeTo?.({ pitch: 0, bearing: 0, duration: 900 });
  }, [
    map,
    setMapCenter,
    setMapZoom,
    setPincodePopup,
    setPincodeRouteDestination,
    setLocationSearchResults,
  ]);

  useEffect(() => {
    fetch("/api/geo")
      .then((res) => res.json())
      .then((data: GeoFingerprint) => {
        if (data?.location?.latitude != null && data?.location?.longitude != null) {
          const loc = {
            lat: data.location.latitude,
            lng: data.location.longitude,
          };
          setUserLocation(loc);
          setMapCenter(loc);
          setMapZoom(10);
        }
      })
      .catch(() => {});
  }, [setUserLocation, setMapCenter, setMapZoom]);

  const fetchFingerprint = async () => {
    const data = await userInfo();
    console.log(data); // Contains visitor ID, device info, etc.
  };
  
  useEffect(() => {
    fetchFingerprint();
  }, []);

  const getLocationFromIP = useCallback(async (): Promise<{
    lat: number;
    lng: number;
  } | null> => {
    try {
      const response = await fetch("https://ipapi.co/json/");
      const data = await response.json();
      if (data.latitude && data.longitude) {
        return { lat: data.latitude, lng: data.longitude };
      }
      return null;
    } catch {
      return null;
    }
  }, []);

  const requestUserLocation = useCallback(() => {
    return new Promise<{ lat: number; lng: number } | null>((resolve) => {
      const tryIPFallback = async () => {
        const ipLocation = await getLocationFromIP();
        if (ipLocation) {
          setUserLocation(ipLocation);
          resolve(ipLocation);
        } else {
          resolve(null);
        }
      };

      if (!("geolocation" in navigator)) {
        tryIPFallback();
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(location);
          resolve(location);
        },
        () => tryIPFallback(),
        { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 }
      );
    });
  }, [setUserLocation, getLocationFromIP]);

  const handleGetDirections = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!coords) return;

    if (sameCoords(pincodeRouteDestination, coords)) {
      setPincodeRouteDestination(null);
      return;
    }

    let currentUserLocation = userLocation;
    if (!currentUserLocation) {
      currentUserLocation = await requestUserLocation();
      if (!currentUserLocation) {
        setError("Unable to get your location. Enable location or try again.");
        return;
      }
    }

    setIsLoadingRoute(true);
    setPincodeRouteDestination(coords);
    setTimeout(() => setIsLoadingRoute(false), 1500);
  };

  const handleSearch = async () => {
    const gen = searchGenerationRef.current;
    setError("");
    setPincodePopup(null);
    if (!pincode.trim()) {
      setError("Enter a 6-digit pincode");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/pincode", {
        method: "POST",
        body: JSON.stringify({ pincode: pincode.trim() }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();

      if (searchGenerationRef.current !== gen) return;

      if (!res.ok) {
        setError(data.error ?? "Something went wrong");
        return;
      }

      const coordsNext = {
        lat: data.coordinates.latitude,
        lng: data.coordinates.longitude,
      };
      setAddress(data.address);
      setCoords(coordsNext);
      setMapCenter(coordsNext);
      setMapZoom(13);
      setPincodePopup({
        lngLat: coordsNext,
        pincode: pincode.trim(),
        address: data.address,
      });
      const hasUserLocation = useMapsStore.getState().userLocation;
      if (hasUserLocation) {
        setPincodeRouteDestination(coordsNext);
      } else {
        setPincodeRouteDestination(null);
      }
    } finally {
      if (searchGenerationRef.current === gen) setLoading(false);
    }
  };

  const handleLocationSearch = async () => {
    const gen = searchGenerationRef.current;
    const query = locationQuery.trim();
    if (!query) {
      setError("Enter city or location name");
      return;
    }
    setError("");
    setLocationLoading(true);
    setPincodePopup(null);
    setPincodeRouteDestination(null);
    try {
      const res = await fetch("/api/pincode", {
        method: "POST",
        body: JSON.stringify({ location: query }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();

      if (searchGenerationRef.current !== gen) return;

      if (!res.ok) {
        setLocationResults([]);
        setLocationSearchResults([]);
        setError(data.error ?? "Unable to fetch location results");
        return;
      }
      if (data.success === false) {
        setLocationResults([]);
        setLocationSearchResults([]);
        setError(data.error ?? "No location results");
        return;
      }

      const results = (data.locations ?? []) as LocationResult[];
      setLocationResults(results);
      setLocationSearchResults(
        results.map((item) => ({
          name: item.name,
          district: item.district,
          state: item.state,
          pincode: item.pincode,
          coordinates: {
            lat: item.coordinates.latitude,
            lng: item.coordinates.longitude,
          },
        }))
      );

      if (results[0]) {
        const first = results[0];
        const firstCoords = {
          lat: first.coordinates.latitude,
          lng: first.coordinates.longitude,
        };
        setCoords(firstCoords);
        setMapCenter(firstCoords);
        setMapZoom(11);
        setPincodePopup({
          lngLat: firstCoords,
          pincode: first.pincode,
          address: {
            state: first.state,
            district: first.district,
            block: first.name,
          },
        });
      }
    } finally {
      if (searchGenerationRef.current === gen) setLocationLoading(false);
    }
  };

  /** Focus map + popup on one postal result (used by card click and eye button). */
  const handleSelectLocationResult = (item: LocationResult) => {
    const selected = {
      lat: item.coordinates.latitude,
      lng: item.coordinates.longitude,
    };
    setCoords(selected);
    setMapCenter(selected);
    setMapZoom(14);
    setPincodePopup({
      lngLat: selected,
      pincode: item.pincode,
      address: {
        state: item.state,
        district: item.district,
        block: item.name,
      },
    });
  };

  return (
    <div
      className={cn(
        "relative flex w-[min(420px,calc(100vw-2rem))] flex-col gap-4 overflow-hidden rounded-2xl border-2 border-border/80",
        "bg-linear-to-b from-background via-background/98 to-muted/30 p-5 shadow-xl shadow-black/10",
        "ring-1 ring-primary/10 backdrop-blur-md",
        "min-h-[min(72vh,820px)] max-h-[min(88vh,900px)]"
      )}
      style={{ zIndex: 8 }}
    >
      <div className="space-y-4 shrink-0">
        <div className="space-y-2">
          <label htmlFor="pincode-input" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Pincode
          </label>
          <div
            className={cn(
              "flex items-center gap-2 rounded-xl border border-input/90 bg-background/80 px-3 py-1.5 shadow-inner",
              "transition-shadow focus-within:border-primary/50 focus-within:shadow-[0_0_0_3px_hsl(var(--primary)/0.15)]"
            )}
          >
            <input
              id="pincode-input"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              placeholder="6-digit pincode"
              value={pincode}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(0, 6);
                setPincode(v);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !loading) {
                  e.preventDefault();
                  handleSearch();
                }
              }}
              className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground/70"
              disabled={loading}
              autoComplete="postal-code"
            />
            <button
              type="button"
              title="Search pincode"
              aria-label="Search pincode on map"
              disabled={loading}
              onClick={() => handleSearch()}
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-full",
                "bg-primary text-primary-foreground shadow-md transition-transform",
                "hover:scale-105 hover:shadow-lg active:scale-95",
                "disabled:pointer-events-none disabled:opacity-60"
              )}
            >
              {loading ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <LocationSearchIcon className="size-5" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="location-input" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            City / location
          </label>
          <div
            className={cn(
              "flex items-center gap-2 rounded-xl border border-input/90 bg-background/80 px-3 py-1.5 shadow-inner",
              "transition-shadow focus-within:border-primary/50 focus-within:shadow-[0_0_0_3px_hsl(var(--primary)/0.15)]"
            )}
          >
            <input
              id="location-input"
              type="text"
              placeholder="e.g. Dadar, Thane"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !locationLoading) {
                  e.preventDefault();
                  handleLocationSearch();
                }
              }}
              className="min-w-0 flex-1 border-0 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground/70"
              disabled={locationLoading}
              autoComplete="off"
            />
            <button
              type="button"
              title="Search location"
              aria-label="Search location on map"
              disabled={locationLoading}
              onClick={() => handleLocationSearch()}
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-full",
                "bg-primary text-primary-foreground shadow-md transition-transform",
                "hover:scale-105 hover:shadow-lg active:scale-95",
                "disabled:pointer-events-none disabled:opacity-60"
              )}
            >
              {locationLoading ? (
                <Loader2 className="size-5 animate-spin" />
              ) : (
                <LocationSearchIcon className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-2 border-dashed"
          onClick={handleClear}
          disabled={loading || locationLoading}
          title="Clear searches and reset map to India view"
        >
          <Eraser className="size-4" />
          Clear
        </Button>
      </div>

      {error && (
        <p className="shrink-0 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      {address && (
        <div className="shrink-0 space-y-3">
          <div className="rounded-xl border border-border/80 bg-muted/40 p-3 text-sm shadow-sm">
            <p><strong>State:</strong> {address.state}</p>
            <p><strong>District:</strong> {address.district}</p>
            <p><strong>Block/Taluka:</strong> {address.block}</p>
          </div>
          {/* <button
            type="button"
            onClick={handleGetDirections}
            disabled={isLoadingRoute}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-md border border-input bg-background hover:bg-muted/50 text-sm font-medium disabled:opacity-50"
          >
            {isLoadingRoute ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Getting route…
              </>
            ) : sameCoords(pincodeRouteDestination, coords) ? (
              "Clear route"
            ) : (
              <>
                <Route className="size-4" />
                Get directions
              </>
            )}
          </button> */}
        </div>
      )}

      {locationResults.length > 0 && (
        <div className="flex min-h-0 flex-1 flex-col gap-2">
          <p className="shrink-0 text-sm font-semibold text-foreground">
            Found{" "}
            <span className="text-primary">{locationResults.length}</span> location
            {locationResults.length === 1 ? "" : "s"}
          </p>
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1 [scrollbar-gutter:stable]">
            {locationResults.map((item, index) => (
              <motion.div
                key={`${item.pincode}-${item.name}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: Math.min(index * 0.04, 0.35) }}
                className="group flex gap-0 overflow-hidden rounded-xl border border-border/90 bg-card text-sm shadow-sm transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => handleSelectLocationResult(item)}
                  className="flex min-w-0 flex-1 flex-col gap-1.5 p-3 text-left transition-colors hover:bg-muted/50"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-bold tabular-nums text-primary">
                      {item.pincode}
                    </span>
                    <span className="font-semibold text-foreground">{item.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground/90">District:</span> {item.district}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground/90">State:</span> {item.state}
                  </p>
                </button>
                <div className="flex shrink-0 flex-col justify-center border-l border-border/80 bg-linear-to-b from-muted/30 to-muted/60 p-1.5">
                  <Button
                    type="button"
                    variant="default"
                    size="icon"
                    className={cn(
                      "size-12 rounded-full shadow-md transition-transform",
                      "bg-primary text-primary-foreground hover:scale-105 hover:bg-primary/90",
                      "ring-2 ring-primary/25 ring-offset-2 ring-offset-background"
                    )}
                    aria-label={`Show ${item.name} on map`}
                    title="Show on map"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectLocationResult(item);
                    }}
                  >
                    <Eye className="size-5 stroke-[2.5]" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}