"use client";

import React from "react";
import Link from "next/link";

const MARQUEE_ITEMS = [
  { label: "Digital Business Card", href: "/services/branding" },
  { label: "GMB Optimization", href: "/services/google-business-profile" },
  { label: "Website Development", href: "/services/website-development" },
  { label: "Social Media", href: "/services/social-media-marketing" },
  { label: "WhatsApp Marketing", href: "/services/branding" },
  { label: "Google & Meta Ads", href: "/services/google-ads" },
  { label: "Google Shopping Ads", href: "/services/google-shopping-ads" },
  { label: "Branding & Identity", href: "/services/branding" },
  { label: "AI & Automation", href: "/ai-automation" },
];

export function WhatWeDoMarquee() {
  return (
    <section
      aria-label="Core Services Marquee"
      className="font-zen-dots w-full bg-brand-card border-b border-brand-border py-6 sm:py-8 overflow-hidden transition-colors duration-200"
    >
      <div
        className="dw-marquee-wrap relative w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 2.5%, black 97.5%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 2.5%, black 97.5%, transparent 100%)",
        }}
      >
        <div className="dw-marquee-track items-center">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
            >
              {MARQUEE_ITEMS.map((item) => (
                <React.Fragment key={`${dupIndex}-${item.label}`}>
                  <Link
                    href={item.href}
                    tabIndex={dupIndex === 1 ? -1 : undefined}
                    className="text-base sm:text-lg lg:text-xl tracking-[0.02em] font-normal text-brand-navy hover:text-brand-blue transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-brand-cyan shrink-0"
                  />
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
