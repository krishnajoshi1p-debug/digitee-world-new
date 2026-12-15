"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/data";
import { SplitTextHeading } from "../SplitTextHeading";
import { useShouldReduceMotion } from "../ThemeProvider";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

const PROCESS_STEP_MEDIA: Record<string, { src: string; alt: string }> = {
  "01": {
    src: "/images/hero-studio.jpg",
    alt: "Business discovery notes and digital audit planning in Kota studio",
  },
  "02": {
    src: "/images/service-gbp-overview.jpg",
    alt: "Local search demand audit, Google Maps presence, and competitor research",
  },
  "03": {
    src: "/images/agency-studio.jpg",
    alt: "Channel prioritization, positioning matrix, and analytics strategy",
  },
  "04": {
    src: "/images/service-branding-nfc.jpg",
    alt: "Editorial interfaces, corporate identity collateral, and creative direction",
  },
  "05": {
    src: "/images/service-web-dev.jpg",
    alt: "Responsive website engineering and campaign launch setup",
  },
  "06": {
    src: "/images/service-social-reels.jpg",
    alt: "Creative refinement, reel performance testing, and conversion tuning",
  },
  "07": {
    src: "/images/service-ads-ecommerce.jpg",
    alt: "Performance reporting and scaling winning digital campaigns",
  },
};

export function ProcessHoverReveal() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [tappedStep, setTappedStep] = useState<number | null>(null);
  const prefersReducedMotion = useShouldReduceMotion();

  const activeIndex = hoveredStep !== null ? hoveredStep : tappedStep;

  return (
    <section
      aria-label="Our Process"
      className="relative z-20 bg-brand-white border-b border-brand-border pt-16 pb-20 lg:pt-24 lg:pb-40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="relative z-0 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-brand-blue">Our Process</p>
            <SplitTextHeading
              as="h2"
              splitBy="words"
              trigger="inView"
              text="Discover → Research → Strategy → Design → Execute → Optimize → Grow"
              className="font-editorial text-3xl sm:text-4xl font-medium text-brand-navy"
            />
          </div>
          <p className="text-xs text-brand-slate md:text-right">
            Hover or tap any step to preview the stage workflow
          </p>
        </div>

        <div
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") {
              setHoveredStep(null);
            }
          }}
          className="relative z-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4"
        >
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = activeIndex === idx;
            const media =
              PROCESS_STEP_MEDIA[item.step] ?? PROCESS_STEP_MEDIA["01"];
            const alignRightEdge = idx >= 5;

            return (
              <div
                key={item.step}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    setHoveredStep(idx);
                  }
                }}
                className={`relative ${isActive ? "z-30" : "z-10"}`}
              >
                {/* Desktop Floating Unmasked Image Reveal below hovered step so H2 and step copy stay 100% clear */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      key={`preview-${item.step}`}
                      aria-hidden="true"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : {
                              opacity: 0,
                              y: -8,
                              clipPath: "inset(0% 0% 100% 0%)",
                            }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : {
                              opacity: 1,
                              y: 0,
                              clipPath: "inset(0% 0% 0% 0%)",
                            }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              y: -6,
                              clipPath: "inset(0% 0% 100% 0%)",
                            }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0.01 : 0.24,
                        ease: REVEAL_EASE,
                      }}
                      className={`hidden lg:block pointer-events-none absolute top-[calc(100%+12px)] z-30 w-[260px] rounded-lg border border-brand-cyan/70 bg-brand-card shadow-2xl shadow-black/45 overflow-hidden ${
                        alignRightEdge ? "right-0" : "left-0"
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full bg-brand-ice">
                        <Image
                          src={media.src}
                          alt={media.alt}
                          fill
                          sizes="260px"
                          className="object-cover"
                        />
                      </div>
                      <div className="px-3 py-2 flex items-center justify-between gap-2 bg-brand-card border-t border-brand-border">
                        <span className="text-[11px] font-semibold text-brand-cyan">
                          {item.step}
                        </span>
                        <span className="text-xs font-medium text-brand-navy truncate">
                          {item.title}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => {
                    setHoveredStep(null);
                    setTappedStep((prev) => (prev === idx ? null : idx));
                  }}
                  onFocus={() => setHoveredStep(idx)}
                  onBlur={() => setHoveredStep(null)}
                  className={`w-full text-left border-t-2 pt-4 pb-2 space-y-2 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
                    isActive
                      ? "border-brand-cyan"
                      : "border-brand-navy hover:border-brand-blue"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold transition-colors duration-200 ${
                        isActive ? "text-brand-cyan" : "text-brand-blue"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="lg:hidden text-[11px] font-medium text-brand-blue">
                      {isActive ? "Hide" : "Preview"}
                    </span>
                  </div>

                  <h3
                    className={`font-editorial text-lg font-medium transition-colors duration-200 ${
                      isActive ? "text-brand-blue" : "text-brand-navy"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="text-xs text-brand-slate leading-relaxed">
                    {item.description}
                  </p>

                  {/* Mobile/Tablet Touch Inline Masked Image Reveal */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key={`mobile-preview-${item.step}`}
                        initial={
                          prefersReducedMotion
                            ? { height: "auto", opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? { height: 0, opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0.01 : 0.24,
                          ease: REVEAL_EASE,
                        }}
                        className="lg:hidden overflow-hidden pt-2"
                      >
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md border border-brand-border bg-brand-ice">
                          <Image
                            src={media.src}
                            alt={media.alt}
                            fill
                            sizes="(max-width: 640px) 100vw, 320px"
                            className="object-cover"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
