"use client";

import HeroSection from "@/components/hero-section";
import { LandingTheme } from "@/components/landing-theme";
import { NavHeader } from "@/components/masterLayout/nav-header";

export default function Home() {
  return (
    <LandingTheme>
      <NavHeader />
      <HeroSection />
    </LandingTheme>
  );
}
