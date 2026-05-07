"use client";

import Link from "next/link";
import { Circle, Github, Layers, Map as MapIcon, Mountain, RotateCcw, Satellite } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMap } from "@/components/ui/map";
import { SITE_GITHUB_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useMapsStore } from "@/store/map-store";
import { ThemeToggle } from "@/components/theme-toogle";

const mapStyles = [
  { id: "default", name: "Default", icon: Circle, description: "Follows theme" },
  { id: "streets", name: "Streets", icon: MapIcon, description: "Detailed roads" },
  { id: "outdoors", name: "Outdoors", icon: Mountain, description: "Terrain & trails" },
  { id: "satellite", name: "Satellite", icon: Satellite, description: "Aerial view" },
] as const;

/**
 * Viewport-fixed toolbar (must render outside transformed/overflow-hidden panels
 * so position:fixed anchors to the screen, not the search card).
 */
export function MapToolbar() {
  const { map, isLoaded } = useMap();
  const mapStyle = useMapsStore((s) => s.mapStyle);
  const setMapStyle = useMapsStore((s) => s.setMapStyle);

  const handle3DView = () => {
    map?.easeTo({ pitch: 60, bearing: -20, duration: 1000 });
  };

  const handleResetView = () => {
    map?.easeTo({ pitch: 0, bearing: 0, duration: 1000 });
  };

  return (
    <div
      className="pointer-events-auto fixed top-4 right-4 z-60 flex flex-row flex-wrap items-center gap-2"
      role="toolbar"
      aria-label="Map tools"
    >
      {isLoaded && (
        <>
          <Button
            variant="outline"
            size="sm"
            className="border bg-background/95 shadow-lg backdrop-blur-sm"
            onClick={handle3DView}
          >
            <Mountain className="mr-1.5 size-4" />
            3D View
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border bg-background/95 shadow-lg backdrop-blur-sm"
            onClick={handleResetView}
          >
            <RotateCcw className="mr-1.5 size-4" />
            Reset
          </Button>
        </>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="size-9 border bg-background/95 shadow-lg backdrop-blur-sm sm:size-10"
            aria-label="Map style"
          >
            <Layers className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          {mapStyles.map((style) => {
            const Icon = style.icon;
            return (
              <DropdownMenuItem
                key={style.id}
                onClick={() =>
                  setMapStyle(style.id as "default" | "streets" | "outdoors" | "satellite")
                }
                className={cn("gap-3", mapStyle === style.id && "bg-accent")}
              >
                <Icon className="size-4 shrink-0" />
                <div className="flex flex-col">
                  <span className="font-medium">{style.name}</span>
                  <span className="text-xs text-muted-foreground">{style.description}</span>
                </div>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
      <ThemeToggle className="size-9 border bg-background/95 shadow-lg backdrop-blur-sm sm:size-10" />
      <Button variant="outline" size="icon" className="size-9 border bg-background/95 shadow-lg backdrop-blur-sm sm:size-10" asChild>
        <Link
          href={SITE_GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <Github className="size-4" />
        </Link>
      </Button>
    </div>
  );
}
