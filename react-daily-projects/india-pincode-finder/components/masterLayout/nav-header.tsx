"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Github } from "lucide-react";
import {
  Navbar as NavbarRoot,
  NavBody,
  NavItems,
  MobileNav,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "../ui/resizable-navbar";
import { Button } from "@/components/ui/button";
import { SITE_GITHUB_URL } from "@/lib/site";

const navItems = [
  {
    name: "Get Started",
    link: "/india-pincode-finder",
  },
];

export function NavHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full">
      <NavbarRoot>
        {/* Desktop Navigation */}
        <NavBody className="w-full mx-auto rounded-full border-2 border-[#1e9df1] bg-[#1e9df1/50]! dark:bg-[#1e9df1/50]!">
          {/* Left: India logo */}
          <Link
            href="/"
            className="relative z-20 mr-4 flex items-center px-2 py-1"
            aria-label="Home"
          >
            <Image
              src="/india-logo.png"
              alt="India"
              width={48}
              height={48}
              className="object-contain"
            />
          </Link>
          <NavItems items={navItems} />
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="bg-background! size-11 shadow-lg"
              asChild
            >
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
        </NavBody>

        {/* Mobile Navigation */}
        <MobileNav className="w-full mx-auto rounded-full border-2 border-[#1e9df1] bg-[#1e9df1/50]! dark:bg-[#1e9df1/50]!">
          <MobileNavHeader>
            <Link
              href="/"
              className="flex items-center px-2 py-1"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-label="Home"
            >
              <Image
                src="/india-logo.png"
                alt="India"
                width={40}
                height={40}
                className="object-contain"
              />
            </Link>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="bg-background! size-9 shadow-lg"
                asChild
              >
                <Link
                  href={SITE_GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github className="size-4" />
                </Link>
              </Button>
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              />
            </div>
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {navItems.map((item, idx) => (
              <a
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={() => setIsMobileMenuOpen(false)}
                className="relative text-neutral-600 dark:text-neutral-300"
              >
                <span className="block">{item.name}</span>
              </a>
            ))}
            <div className="flex w-full flex-col gap-4">
              <NavbarButton
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="w-full"
                href="/india-pincode-finder"
              >
                Get Started
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </NavbarRoot>
      <DummyContent />
    </div>
  );
}

const DummyContent = () => {
  return <div className="container mx-auto p-2 pt-20"></div>;
};
