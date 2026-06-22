"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

type ThemeTransitionProps = {
  variant?: "circle-pivot" | string;
  position?: "top-center" | string;
};

export default function ThemeTransition({
  variant = "circle-pivot",
  position = "top-center",
}: ThemeTransitionProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      data-variant={variant}
      data-position={position}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border bg-background text-foreground transition hover:scale-105 hover:bg-secondary"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}
