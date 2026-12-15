"use client";

import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { useColorMode } from "./ThemeProvider";

interface BrandLogoProps {
  inverted?: boolean;
  showTagline?: boolean;
}

/**
 * Renders the owner's supplied transparent PNG logo (`public/brand/logo.png`)
 * with zero background box so it blends directly with the header and hero.
 * Applies subtle crisp edge drop-shadows tailored to Dark vs Light surfaces so
 * the hollow `DIGITEE` letterforms stay legible against both #000000 and #FFFFFF.
 */
export function BrandLogo({
  inverted = false,
  showTagline = true,
}: BrandLogoProps) {
  const { mode } = useColorMode();
  const isDarkSurface = inverted || mode === "dark";

  if (SITE_CONFIG.suppliedLogoPath) {
    return (
      <Link
        href="/"
        aria-label={`${SITE_CONFIG.companyName} — Home`}
        className="inline-flex shrink-0 items-center bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_CONFIG.suppliedLogoPath}
          alt={`${SITE_CONFIG.companyName} — ${SITE_CONFIG.positioning}`}
          className="h-10 sm:h-11 w-auto object-contain bg-transparent"
          style={{
            filter: isDarkSurface
              ? "brightness(1.12) contrast(1.15) drop-shadow(0 0 1px rgba(255,255,255,0.98)) drop-shadow(0 0 2px rgba(255,255,255,0.55))"
              : "contrast(1.18) drop-shadow(0 0 0.8px #102D50) drop-shadow(0 0 1.4px rgba(16,45,80,0.85))",
          }}
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${SITE_CONFIG.companyName} — Home`}
      className="inline-flex flex-col leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
    >
      <span
        className={`font-editorial text-lg sm:text-xl font-medium tracking-tight ${
          inverted ? "text-white" : "text-brand-navy"
        }`}
      >
        DIGITEE WORLD
      </span>
      {showTagline && (
        <span
          className={`mt-1 text-[11px] font-normal ${
            inverted ? "text-brand-on-dark" : "text-brand-slate"
          }`}
        >
          {SITE_CONFIG.tagline}
        </span>
      )}
    </Link>
  );
}
