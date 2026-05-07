"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

/**
 * Landing page stays light-only: no OS/user dark styling so navbar and hero match.
 * Restores the previous next-themes value when leaving this route.
 */
export function LandingTheme({ children }: { children: React.ReactNode }) {
  const { setTheme } = useTheme();
  const previousThemeRef = useRef<string | null>(null);

  useEffect(() => {
    previousThemeRef.current =
      typeof window !== "undefined"
        ? window.localStorage.getItem("theme")
        : null;
    setTheme("light");

    return () => {
      const prev = previousThemeRef.current;
      if (prev === "light" || prev === "dark" || prev === "system") {
        setTheme(prev);
      } else {
        setTheme("system");
      }
    };
  }, [setTheme]);

  return <>{children}</>;
}
