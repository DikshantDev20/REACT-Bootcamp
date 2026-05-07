"use client";

import IndiaPincodeFinderLayout from "@/components/india-pincode-finder/india-pincode-finder-layout";
import { MapToolbar } from "@/components/india-pincode-finder/map-toolbar";
import { PincodeMapView } from "@/components/india-pincode-finder/map-view";
import { Map, MapControls, MapProvider } from "@/components/ui/map";

export default function PincodePage() {
  return (
    <MapProvider>
      <Map className="relative w-full h-full min-h-dvh overflow-hidden">
        {/* Map as background — z-index: 1 */}
        <div className="absolute inset-0" style={{ zIndex: 1 }}>
          <PincodeMapView />
        </div>
        {/* Map controls — bottom-right */}
        <MapControls
          position="bottom-right"
          showZoom
          showCompass
          showLocate
          showFullscreen
        />
        {/* Search overlay — z-index: 8 */}
        <div className="absolute top-4 left-4 z-50 flex items-start justify-start pointer-events-none">
          <div className="pointer-events-auto">
            <IndiaPincodeFinderLayout />
          </div>
        </div>
        {/* Top-right tools — outside search card so fixed positioning uses the viewport */}
        <MapToolbar />
      </Map>
    </MapProvider>
  );
}