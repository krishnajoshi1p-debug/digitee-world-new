"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, User } from "lucide-react";
import { useShouldReduceMotion } from "../ThemeProvider";

interface HorizontalStoryCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string | null;
  imageAlt: string;
  isPortrait?: boolean;
}

const HORIZONTAL_CARDS: HorizontalStoryCard[] = [
  {
    id: "founder",
    tag: "Founder & CEO",
    title: "Chanchal Singh",
    description:
      "BBA in Digital Marketing; NCC Cadet Warrant Officer, 7 Raj. Air Squadron NCC Kota (completing NCC journey in 2026).",
    image: "/images/team/chanchal-singh.webp",
    imageAlt: "Chanchal Singh, Founder & CEO of DIGITEE WORLD",
    isPortrait: true,
  },
  {
    id: "director",
    tag: "CEO & Director",
    title: "Mahaveer Singh Solanki",
    description:
      "Directing enterprise partnerships, service operations, and regional expansion across Rajasthan and Madhya Pradesh.",
    image: "/images/team/mahaveer-singh-solanki.webp",
    imageAlt: "Mahaveer Singh Solanki, CEO & Director of DIGITEE WORLD",
    isPortrait: true,
  },
  {
    id: "rajasthan-head",
    tag: "Rajasthan Head",
    title: "Mahaveer Gochar",
    description:
      "Leading local business onboarding, Maps visibility execution, and client delivery across Rajasthan.",
    image: "/images/team/mahaveer-gochar.webp",
    imageAlt: "Mahaveer Gochar, Rajasthan Head at DIGITEE WORLD",
    isPortrait: true,
  },
  {
    id: "team-slot-04",
    tag: "Role & Work Updating",
    title: "Team Member 04",
    description: "Name, role details, and original portrait photo to be added.",
    image: null,
    imageAlt: "Open slot for team member 04 portrait",
  },
  {
    id: "team-slot-05",
    tag: "Role & Work Updating",
    title: "Team Member 05",
    description: "Name, role details, and original portrait photo to be added.",
    image: null,
    imageAlt: "Open slot for team member 05 portrait",
  },
  {
    id: "team-slot-06",
    tag: "Role & Work Updating",
    title: "Team Member 06",
    description: "Name, role details, and original portrait photo to be added.",
    image: null,
    imageAlt: "Open slot for team member 06 portrait",
  },
];

function subscribeDesktop(callback: () => void): () => void {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getDesktopSnapshot(): boolean {
  return window.matchMedia("(min-width: 1024px)").matches;
}

function getServerDesktopSnapshot(): boolean {
  return false;
}

export function AboutHorizontalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useShouldReduceMotion();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    getDesktopSnapshot,
    getServerDesktopSnapshot
  );

  const maxTranslateX = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const x = useTransform(
    [smoothProgress, maxTranslateX],
    ([progress, maxDist]) => {
      if (!isDesktop || prefersReducedMotion) return 0;
      return -(progress as number) * (maxDist as number);
    }
  );

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const overflow = Math.max(0, track.scrollWidth - stage.clientWidth);
      maxTranslateX.set(overflow);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (stageRef.current) observer.observe(stageRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [maxTranslateX, isDesktop]);

  const enableHorizontalScroll = !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      aria-label="DIGITEE WORLD company story and leadership horizontal showcase"
      className={`relative bg-[#060c16] text-white border-y border-brand-border-dark ${
        enableHorizontalScroll ? "lg:h-[260vh]" : ""
      }`}
    >
      <div
        ref={stageRef}
        className={
          enableHorizontalScroll
            ? "py-14 lg:py-0 lg:sticky lg:top-[73px] lg:h-[calc(100vh-73px)] lg:flex lg:flex-col lg:justify-center overflow-hidden"
            : "py-14 lg:py-20 overflow-hidden"
        }
      >
        {/* Top micro-bar inside the pinned horizontal stage */}
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-6 flex items-center justify-between gap-4">
          <div className="text-xs font-medium tracking-wider text-brand-cyan">
            [ABOUT DIGITEE WORLD]
          </div>
          <div className="hidden lg:flex items-center gap-3 text-xs text-brand-on-dark">
            <span>Scroll down to move sideways</span>
            <div className="w-28 h-[2px] bg-white/15 overflow-hidden">
              <motion.div
                style={{ scaleX: smoothProgress }}
                className="h-full w-full origin-left bg-brand-cyan"
              />
            </div>
          </div>
        </div>

        {/* Desktop: Vertical-to-Horizontal track | Mobile: stacked intro + clean horizontal snap cards */}
        <div className="w-full">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex flex-col lg:flex-row lg:items-stretch gap-8 lg:gap-7 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16 lg:w-max will-change-transform"
          >
            {/* Opening Giant Typographic Slide */}
            <div className="w-full px-4 sm:px-6 lg:px-0 lg:w-[58vw] max-w-[820px] shrink-0 flex flex-col justify-between py-2 lg:py-4 lg:pr-12 lg:border-r lg:border-white/10">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-widest text-brand-on-dark uppercase">
                  Leadership · Philosophy · Presence
                </p>
                <h2 className="font-editorial text-[2.75rem] sm:text-[4.5rem] lg:text-[6.25rem] xl:text-[7rem] font-medium tracking-tight leading-[0.94] text-white">
                  ABOUT US
                  <span className="block text-brand-cyan">&amp; TEAM</span>
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-6 lg:pt-8">
                <p className="text-sm sm:text-base text-brand-on-dark max-w-md leading-relaxed">
                  Meet the leadership behind DIGITEE WORLD and how our Kota and
                  Indore team engineers strategy, execution, and measurable
                  digital growth.
                </p>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-brand-cyan shrink-0">
                  <span className="lg:hidden">Swipe team cards</span>
                  <span className="hidden lg:inline">Keep scrolling</span>
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>

            {/* Cards Strip: clean left-aligned swipe track on Mobile, continues horizontal row on Desktop */}
            <div className="flex items-stretch gap-5 sm:gap-7 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none px-4 sm:px-6 lg:px-0 pb-4 lg:pb-0">
              {HORIZONTAL_CARDS.map((card, idx) => (
                <article
                  key={card.id}
                  className="group w-[280px] sm:w-[330px] lg:w-[350px] h-[380px] sm:h-[420px] lg:h-[450px] shrink-0 snap-start rounded-lg border border-brand-border-dark bg-brand-navy-deep overflow-hidden flex flex-col transition-colors duration-300 hover:border-brand-cyan/60"
                >
                  <div className="relative h-[64%] w-full overflow-hidden bg-[#0a1426] border-b border-brand-border-dark flex items-center justify-center">
                    {card.image ? (
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        fill
                        sizes="360px"
                        className={`object-cover ${
                          card.isPortrait ? "object-top" : "object-center"
                        } grayscale contrast-110 transition-all duration-500 ease-out group-hover:grayscale-0 group-hover:scale-[1.04]`}
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2.5 text-brand-on-dark/70 px-6 text-center">
                        <div className="h-14 w-14 rounded-full border border-brand-border-dark bg-[#0e1c34] flex items-center justify-center">
                          <User className="h-7 w-7 text-brand-cyan/70" />
                        </div>
                        <span className="text-xs font-medium tracking-wide text-brand-on-dark/80">
                          Portrait Slot 0{idx + 1}
                        </span>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 rounded bg-black/70 px-2 py-0.5 text-[11px] font-medium text-brand-cyan border border-white/15">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                    <div className="space-y-1">
                      <div className="text-[11px] font-semibold tracking-wide text-brand-cyan">
                        {card.tag}
                      </div>
                      <h3 className="font-editorial text-xl font-medium text-white leading-snug">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-xs text-brand-on-dark leading-relaxed line-clamp-3">
                      {card.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
