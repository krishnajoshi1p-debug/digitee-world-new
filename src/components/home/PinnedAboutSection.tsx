"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ORIGINAL_POSITIONING_POINTS } from "@/lib/data";
import { SplitTextHeading } from "../SplitTextHeading";
import { useShouldReduceMotion } from "../ThemeProvider";
import { ABOUT_PILLARS, AboutPillarsAccordion } from "./AboutPillarsAccordion";

const STORY_STAGE_LABELS = [
  { key: "FORCE", subtitle: "Strategy", range: [0, 1] as const },
  { key: "ENERGY", subtitle: "Consistency", range: [2, 4] as const },
  { key: "MOMENTUM", subtitle: "Data & Action", range: [5, 6] as const },
];

function subscribeDesktopQuery(callback: () => void): () => void {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getIsDesktop(): boolean {
  return window.matchMedia("(min-width: 1024px)").matches;
}

function getServerIsDesktop(): boolean {
  return false;
}

export function PinnedAboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const aboutVideoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useShouldReduceMotion();
  const sectionInView = useInView(sectionRef, { amount: 0.02 });
  const isDesktop = useSyncExternalStore(
    subscribeDesktopQuery,
    getIsDesktop,
    getServerIsDesktop
  );
  const [scrollStep, setScrollStep] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReducedMotion || !isDesktop) return;
    const clamped = Math.min(0.999, Math.max(0, latest));
    const nextStep = Math.min(
      ABOUT_PILLARS.length - 1,
      Math.floor(clamped * ABOUT_PILLARS.length)
    );
    setScrollStep((prev) => (prev === nextStep ? prev : nextStep));
  });

  useEffect(() => {
    const videoEl = aboutVideoRef.current;
    if (!videoEl) return;
    if (prefersReducedMotion || !sectionInView) {
      videoEl.pause();
    } else if (videoEl.paused) {
      void videoEl.play().catch(() => {});
    }
  }, [prefersReducedMotion, sectionInView]);

  const isPinnedLayout = !prefersReducedMotion;
  const activeStageTitle =
    ABOUT_PILLARS[scrollStep]?.title ?? ABOUT_PILLARS[0].title;
  const highlightedPointIdx = Math.min(
    ORIGINAL_POSITIONING_POINTS.length - 1,
    Math.floor((scrollStep / (ABOUT_PILLARS.length - 1)) * 3.5)
  );

  return (
    <section
      ref={sectionRef}
      aria-label="About DIGITEE WORLD interactive overview"
      className={`relative bg-brand-ice border-b border-brand-border ${
        isPinnedLayout ? "lg:h-[235vh]" : ""
      }`}
    >
      <div
        className={
          isPinnedLayout
            ? "py-14 lg:py-6 lg:sticky lg:top-[73px] lg:min-h-[calc(100vh-73px)] lg:flex lg:items-center"
            : "py-16 lg:py-20"
        }
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Pinned Column (Focused: Heading split + scroll-linked progress only) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-brand-blue">
                  About DIGITEE WORLD
                </p>
                {isDesktop && !prefersReducedMotion && (
                  <span className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-brand-slate">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
                    <span>
                      0{scrollStep + 1} / 0{ABOUT_PILLARS.length} ·{" "}
                      {activeStageTitle}
                    </span>
                  </span>
                )}
              </div>

              <SplitTextHeading
                as="h2"
                splitBy="words"
                trigger="inView"
                text="Helping local businesses become recognizable digital brands."
                className="font-editorial text-3xl sm:text-4xl lg:text-[2.1rem] font-medium leading-[1.16] text-brand-navy"
              />

              <p className="text-sm sm:text-[15px] text-brand-slate leading-relaxed">
                DIGITEE WORLD is a digital marketing and technology company
                based in Kota, Rajasthan. We bring strategy, design, web
                engineering, local discovery, and AI-assisted workflows together
                under one accountable partner.
              </p>

              <div className="relative aspect-[16/9] max-h-[230px] w-full overflow-hidden rounded-lg border border-brand-border bg-brand-card">
                <video
                  ref={aboutVideoRef}
                  src="/videos/about-analytics.mp4"
                  autoPlay={!prefersReducedMotion}
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label="DIGITEE WORLD team reviewing live digital growth and analytics performance charts"
                  className="h-full w-full object-cover"
                />

                {isDesktop && !prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-black/25"
                  >
                    <motion.div
                      style={{ scaleX: smoothProgress }}
                      className="h-full w-full origin-left bg-brand-cyan"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {STORY_STAGE_LABELS.map((stage) => {
                  const isStageActive =
                    isDesktop &&
                    !prefersReducedMotion &&
                    scrollStep >= stage.range[0] &&
                    scrollStep <= stage.range[1];
                  return (
                    <div
                      key={stage.key}
                      className={`rounded-md border p-2.5 transition-colors duration-200 ${
                        isStageActive
                          ? "border-brand-blue bg-brand-card"
                          : "border-brand-border bg-brand-card/80"
                      }`}
                    >
                      <div
                        className={`text-[11px] font-semibold transition-colors duration-200 ${
                          isStageActive ? "text-brand-cyan" : "text-brand-blue"
                        }`}
                      >
                        {stage.key}
                      </div>
                      <div className="text-xs font-medium text-brand-navy mt-0.5">
                        {stage.subtitle}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Storytelling Pillars Column */}
            <div className="lg:col-span-7">
              <AboutPillarsAccordion
                scrollActiveIndex={
                  isDesktop && !prefersReducedMotion ? scrollStep : null
                }
              />
            </div>
          </div>

          {/* Synchronized Bottom Positioning Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 mt-4 border-t border-brand-border">
            {ORIGINAL_POSITIONING_POINTS.map((point, idx) => {
              const isHighlighted =
                isDesktop &&
                !prefersReducedMotion &&
                highlightedPointIdx === idx;
              return (
                <div
                  key={point.title}
                  className={`space-y-1 border-t-2 pt-2.5 transition-colors duration-200 ${
                    isHighlighted
                      ? "border-brand-cyan"
                      : "border-transparent"
                  }`}
                >
                  <h3 className="font-sans text-sm font-semibold text-brand-navy">
                    {point.title}
                  </h3>
                  <p className="text-xs text-brand-slate leading-relaxed">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
