"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Compass, Cpu } from "lucide-react";
import { useShouldReduceMotion } from "../ThemeProvider";

const BACKGROUND_VIDEO_SRC = "/videos/cinematic-bg.mp4";

const DISPLAY_LINES = [
  "SCALE YOUR",
  "DIGITAL GROWTH",
  "WITH AI",
];

function subscribeDesktop(callback: () => void): () => void {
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

export function CinematicVideoOverlay() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textTriggerRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useShouldReduceMotion();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getIsDesktop,
    getServerIsDesktop
  );
  const isInView = useInView(textTriggerRef, { once: true, amount: 0.2 });
  const videoInView = useInView(sectionRef, { amount: 0.02 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle vertical drift restricted to desktop pointers for silky mobile performance
  const leftTextY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const rightTextY = useTransform(scrollYProgress, [0, 1], [38, -20]);
  const enableDesktopParallax = isDesktop && !prefersReducedMotion;
  const shouldAnimateLines = !prefersReducedMotion && isInView;

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (prefersReducedMotion || !videoInView) {
      el.pause();
    } else if (el.paused) {
      void el.play().catch(() => {});
    }
  }, [prefersReducedMotion, videoInView]);

  return (
    <section
      ref={sectionRef}
      aria-label="Cinematic digital growth showcase"
      className="relative overflow-hidden bg-[#060c16] text-white border-b border-brand-border-dark min-h-[520px] sm:min-h-[600px] lg:min-h-[680px] flex items-center"
    >
      {/* Full-bleed continuously looping background video */}
      <video
        ref={videoRef}
        src={BACKGROUND_VIDEO_SRC}
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Looping digital agency background showcase"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Cinematic contrast scrim so editorial serif overlay remains legible over motion */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6, 12, 22, 0.56) 0%, rgba(6, 12, 22, 0.44) 50%, rgba(6, 12, 22, 0.72) 100%)",
        }}
      />

      {/* SEO-readable Text Overlay Layer (Zero opacity:0 in initial SSR HTML) */}
      <div
        ref={textTriggerRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center lg:min-h-[460px]">
          {/* Left-Center High-Contrast Display Headline */}
          <motion.div
            style={enableDesktopParallax ? { y: leftTextY } : undefined}
            className="lg:col-span-7 space-y-4"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-brand-cyan">
              DIGITEE WORLD · Physics of Digital Growth
            </p>

            <h2
              aria-label={DISPLAY_LINES.join(" ")}
              className="font-cinematic-display text-[2.75rem] sm:text-[3.85rem] lg:text-[4.65rem] xl:text-[5.25rem] font-medium tracking-[0.03em] leading-[1.02] uppercase text-white"
            >
              <span className="sr-only">{DISPLAY_LINES.join(" ")}</span>
              <span aria-hidden="true">
                {DISPLAY_LINES.map((line, idx) => (
                  <span
                    key={line}
                    className="block overflow-hidden pb-[0.06em] -mb-[0.06em]"
                  >
                    <span
                      className={`block ${
                        shouldAnimateLines ? "dw-split-token" : ""
                      }`}
                      style={
                        shouldAnimateLines
                          ? ({
                              "--split-dur": "420ms",
                              "--split-delay": `${40 + idx * 70}ms`,
                            } as React.CSSProperties)
                          : undefined
                      }
                    >
                      {line}
                    </span>
                  </span>
                ))}
              </span>
            </h2>
          </motion.div>

          {/* Lower-Right Editorial Description & Dual Focus Highlights */}
          <motion.div
            style={enableDesktopParallax ? { y: rightTextY } : undefined}
            className="lg:col-span-5 lg:self-end space-y-6"
          >
            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-md">
              We craft conversion-focused websites, measurable local search
              visibility, performance campaigns, and AI-assisted lead workflows
              built to elevate modern businesses across Kota and beyond.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/25 max-w-md">
              <div className="flex items-start gap-2.5">
                <Compass className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-white">
                    Brand Strategy
                  </div>
                  <div className="text-[11px] text-white/75">
                    Search, Maps &amp; Identity
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Cpu className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-white">
                    AI Execution
                  </div>
                  <div className="text-[11px] text-white/75">
                    Web, Ads &amp; Automation
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Link
                href="/services"
                className="dw-btn-outline-dark px-5 py-2.5 text-sm"
              >
                <span>Explore Capabilities</span>
                <ArrowRight className="dw-btn-arrow h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
