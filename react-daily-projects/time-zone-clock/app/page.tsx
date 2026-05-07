'use client';
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import { AnimatedThemeTransition } from "@/components/ui/animted-them-transition";
import ClockGrid from "@/components/world-clock/clock-grid";
import ThemeTransition from "css-theme-transition";
// import ThemeTransition from "@/components/ui/theme-transition";
import "css-theme-transition/theme-transition.css"

import Link from "next/link";

export default function Page() {
  return (
    <main className="p-6 max-w-7xl mx-auto">
      <nav className="mb-6 flex items-center justify-between rounded-xl border px-4 py-3">
        <Link
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
        >
          GitHub
        </Link>
        {/* <ThemeTransition variant="circle-blur" className="h-5 w-5"/> */}
        {/* <AnimatedThemeToggler /> */}
        {/* <AnimatedThemeTransition/> */}
        <AnimatedThemeTransition variant="star" />
<AnimatedThemeTransition variant="hexagon" duration={600} />
<AnimatedThemeTransition variant="square" duration={600} />

      </nav>

      <h1 className="mb-8 text-center text-2xl font-bold">
        🌍 World Clock
      </h1>

      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <ClockGrid />
      </div>
    </main>
  );
}