"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  INDUSTRIES,
  ORIGINAL_PROMOTIONAL_STATEMENT,
  PORTFOLIO_PROJECTS,
  PRIMARY_SERVICE_PILLARS,
  WHY_CHOOSE_US,
} from "@/lib/data";
import { WhatWeDoMarquee } from "./WhatWeDoMarquee";
import { CinematicVideoOverlay } from "./CinematicVideoOverlay";
import { PinnedAboutSection } from "./PinnedAboutSection";
import { ProcessHoverReveal } from "./ProcessHoverReveal";
import { PortfolioMockupPreview } from "../PortfolioMockupPreview";
import { SplitTextHeading } from "../SplitTextHeading";
import { useShouldReduceMotion } from "../ThemeProvider";
import { WhatsAppAction } from "../WhatsAppAction";

const AI_PIPELINE = [
  {
    stage: "Customer Enquiry",
    detail: "Inbound questions via website forms, search clicks, or WhatsApp.",
  },
  {
    stage: "AI Assistant",
    detail: "Prompt initial response answering common questions and capturing intent.",
  },
  {
    stage: "Lead Capture",
    detail: "Structured contact details, service interest, and city recorded cleanly.",
  },
  {
    stage: "CRM",
    detail: "Organized pipeline tracking enquiry status and assigned team follow-up.",
  },
  {
    stage: "Follow-up",
    detail: "Consistent reminders and consultation scheduling without missed messages.",
  },
  {
    stage: "Reporting",
    detail: "Clear visibility into enquiry sources and conversion bottlenecks.",
  },
];

export function HomeSections() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useShouldReduceMotion();
  const heroInView = useInView(heroSectionRef, { amount: 0.02 });

  useEffect(() => {
    const heroVideo = heroVideoRef.current;
    if (!heroVideo) return;
    if (prefersReducedMotion || !heroInView) {
      heroVideo.pause();
    } else if (heroVideo.paused) {
      void heroVideo.play().catch(() => {});
    }
  }, [prefersReducedMotion, heroInView]);

  return (
    <div>
      {/* 1. HERO SECTION (Clean editorial typography kept unobstructed beside the continuous strategy video) */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden bg-[#060c16] text-white border-b border-brand-border-dark flex flex-col lg:min-h-[600px] xl:min-h-[640px] lg:justify-center"
      >
        {/* Continuous background video stage positioned on the right on desktop and top on mobile so text never covers the people */}
        <div className="relative w-full aspect-video lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[56%] xl:w-[58%] overflow-hidden">
          <video
            ref={heroVideoRef}
            src="/videos/hero-agency.mp4"
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            preload="auto"
            aria-label="DIGITEE WORLD strategists discussing digital growth campaigns over laptop"
            className="h-full w-full object-cover object-[center_20%]"
          />

          {/* Mobile bottom edge fade into solid dark hero text zone */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-x-0 bottom-0 h-12"
            style={{
              background:
                "linear-gradient(to top, #060c16 0%, transparent 100%)",
            }}
          />

          {/* Desktop left-edge feather blend so left typography stays completely separate from the video subjects */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #060c16 0%, rgba(6, 12, 22, 0.72) 12%, rgba(6, 12, 22, 0.14) 26%, transparent 42%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 pt-5 pb-10 sm:pt-7 sm:pb-12 lg:py-20">
          <div className="lg:w-[44%] xl:w-[42%] max-w-[490px] space-y-5">
            <div className="inline-flex items-center gap-2 text-[13px] font-medium tracking-wide text-brand-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan shrink-0" />
              <span>Kota&apos;s AI-First Digital Marketing Company</span>
            </div>

            <SplitTextHeading
              as="h1"
              splitBy="chars"
              trigger="mount"
              lines={["Your Business.", "Our Strategy.", "Digital Growth."]}
              stagger={0.015}
              duration={0.36}
              className="font-editorial text-[2.125rem] sm:text-[2.625rem] lg:text-[2.875rem] xl:text-[3.25rem] font-medium tracking-[-0.015em] leading-[1.09] text-white"
            />

            <p className="text-[15px] sm:text-base text-white/85 leading-[1.65] max-w-[42ch]">
              From strategic consultation to AI-first web engineering, local
              search visibility, and performance marketing—our Kota studio
              builds recognizable digital brands.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact"
                className="dw-btn-primary px-5 py-2.5 sm:px-6 sm:py-3 text-sm"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="dw-btn-arrow h-4 w-4" />
              </Link>
              <Link
                href="/portfolio"
                className="dw-btn-outline-dark px-5 py-2.5 sm:px-6 sm:py-3 text-sm"
              >
                <span>Explore Our Work</span>
              </Link>
            </div>

            <p className="pt-3 text-[11px] font-medium tracking-[0.12em] text-white/75 border-t border-white/20 max-w-sm">
              {ORIGINAL_PROMOTIONAL_STATEMENT}
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE DO MARQUEE (Directly below Hero) */}
      <WhatWeDoMarquee />

      {/* VIDEO BACKGROUND WITH TEXT OVERLAY (Starts immediately below Hero scroll) */}
      <CinematicVideoOverlay />

      {/* 2. BRAND INTRODUCTION (Pinned Scroll Storytelling Section) */}
      <PinnedAboutSection />

      {/* 3. SERVICES SECTION */}
      <section className="bg-brand-white border-b border-brand-border py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-brand-border/70">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-brand-blue">
                Our Services
              </p>
              <SplitTextHeading
                as="h2"
                splitBy="words"
                trigger="inView"
                text="Focused digital capabilities built to work together."
                className="font-editorial text-3xl sm:text-4xl font-medium text-brand-navy"
              />
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue hover:underline"
            >
              <span>View complete 8-category service catalogue</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {PRIMARY_SERVICE_PILLARS.map((service, idx) => (
              <div key={service.slug} className="h-full">
                <Link
                  href={service.route}
                  className="group h-full rounded-xl border border-brand-border bg-brand-card overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                >
                  <div>
                    <div className="p-3 pb-0">
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-brand-border/70 bg-brand-ice">
                        <Image
                          src={service.imagePath}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>

                    <div className="p-6 pt-5 space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold tracking-wider text-brand-cyan">
                          0{idx + 1}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px w-8 bg-brand-border transition-all duration-300 group-hover:w-14 group-hover:bg-brand-cyan"
                        />
                      </div>

                      <h3 className="font-editorial text-[1.375rem] sm:text-2xl font-medium leading-snug text-brand-navy transition-colors duration-200 group-hover:text-brand-blue">
                        {service.title}
                      </h3>

                      <p className="text-sm text-brand-slate leading-relaxed">
                        {service.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3">
                    <div className="pt-3.5 border-t border-brand-border/60 flex items-center justify-between text-sm font-medium text-brand-blue">
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Clear Access to Shopping Ads & Website Packages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <Link
              href="/services/google-shopping-ads"
              className="group rounded-xl border border-brand-border bg-brand-ice p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue"
            >
              <div className="space-y-1">
                <h3 className="font-editorial text-xl font-medium text-brand-navy group-hover:text-brand-blue transition-colors">
                  Google Shopping Ads
                </h3>
                <p className="text-sm text-brand-slate">
                  Merchant Center setup, product feed optimization, and product
                  listings on Google.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue shrink-0">
                <span>Explore Shopping Ads</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              href="/packages"
              className="group rounded-xl border border-brand-border bg-brand-ice p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue"
            >
              <div className="space-y-1">
                <h3 className="font-editorial text-xl font-medium text-brand-navy group-hover:text-brand-blue transition-colors">
                  Website Packages — Basic, Professional &amp; E-commerce
                </h3>
                <p className="text-sm text-brand-slate">
                  Compare full feature specifications for 5-page, 15-page, and
                  unlimited-product stores.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue shrink-0">
                <span>Compare Packages</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PORTFOLIO */}
      <section className="bg-brand-ice border-b border-brand-border py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-brand-blue">
                Featured Work &amp; Demonstrations
              </p>
              <SplitTextHeading
                as="h2"
                splitBy="words"
                trigger="inView"
                text="Structured digital systems across key industries."
                className="font-editorial text-3xl sm:text-4xl font-medium text-brand-navy"
              />
              <p className="text-sm text-brand-slate">
                The items below are clearly labelled demonstration showcases
                illustrating our architecture until client-approved media is added.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="dw-btn-secondary px-5 py-2.5 text-sm"
            >
              <span>View All Showcases</span>
              <ArrowRight className="dw-btn-arrow h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group rounded-lg border border-brand-border bg-brand-card p-5 flex flex-col justify-between gap-4 hover:border-brand-blue transition-colors"
              >
                <div className="space-y-4">
                  <PortfolioMockupPreview project={project} compact />
                  <div className="space-y-1.5">
                    <div className="text-xs font-medium text-brand-blue">
                      {project.label} · {project.industry}
                    </div>
                    <h3 className="font-editorial text-xl font-medium text-brand-navy group-hover:text-brand-blue transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-brand-slate line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy pt-3 border-t border-brand-border">
                  <span>Inspect Case Architecture</span>
                  <ArrowRight className="h-3.5 w-3.5 text-brand-blue" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AI & AUTOMATION PREVIEW */}
      <section className="relative overflow-hidden bg-[#081526] text-white border-b border-brand-border-dark py-16 lg:py-24">
        <Image
          src="/images/ai-automation-workflow.jpg"
          alt="DIGITEE WORLD workstation showing customer enquiry inbox, CRM lead pipeline, and automated follow-up schedule"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#081526]/72 via-[#081526]/45 to-[#081526]/78"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-brand-cyan drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]">
                AI &amp; Automation Architecture
              </p>
              <SplitTextHeading
                as="h2"
                splitBy="words"
                trigger="inView"
                text="Turn inbound enquiries into a structured follow-up pipeline."
                className="font-editorial text-3xl sm:text-4xl font-medium text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
              />
              <p className="text-sm sm:text-base text-white/90 leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
                This proposed workflow shows how DIGITEE WORLD designs enquiry
                automation for clients—connecting initial customer questions with
                CRM logging and timely follow-up.
              </p>
            </div>
            <Link
              href="/ai-automation"
              className="dw-btn-primary px-5 py-3 text-sm shrink-0"
            >
              <span>Explore AI Solutions</span>
              <ArrowRight className="dw-btn-arrow h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {AI_PIPELINE.map((item, idx) => (
              <div
                key={item.stage}
                className="rounded-md border border-white/15 bg-[#081526]/82 p-5 space-y-2 transition-colors hover:border-brand-cyan/60"
              >
                <div className="text-xs font-medium text-brand-cyan">
                  Stage 0{idx + 1}
                </div>
                <h3 className="font-sans text-sm font-semibold text-white">
                  {item.stage}
                </h3>
                <p className="text-xs text-white/85 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="bg-brand-white border-b border-brand-border py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-sm font-medium text-brand-blue">
                Why Choose Us · Since June 2022
              </p>
              <SplitTextHeading
                as="h2"
                splitBy="words"
                trigger="inView"
                text="Built for long-term trust, not short-term hype."
                className="font-editorial text-3xl sm:text-4xl font-medium text-brand-navy"
              />
              <div className="flex flex-wrap gap-2 text-[11px] font-medium text-brand-navy">
                {[
                  "MSME Registered",
                  "Sanstha Aadhaar",
                  "ISO 9001 Certified",
                  "NSIC Registered",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="rounded border border-brand-border bg-brand-ice px-2.5 py-1"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-brand-border">
                <Image
                  src="/images/service-branding-nfc.jpg"
                  alt="DIGITEE WORLD corporate branding and NFC identity materials"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-brand-border pt-4 space-y-1.5"
                >
                  <h3 className="font-sans text-base font-semibold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brand-slate leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES WE SERVE */}
      <section className="bg-brand-ice border-b border-brand-border py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-brand-blue">
              Industries We Serve
            </p>
            <SplitTextHeading
              as="h2"
              splitBy="words"
              trigger="inView"
              text="Tailored digital systems for diverse sectors."
              className="font-editorial text-3xl sm:text-4xl font-medium text-brand-navy"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-brand-border bg-brand-card">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.name}
                className="border-r border-b border-brand-border p-5 space-y-1.5"
              >
                <h3 className="font-sans text-sm font-semibold text-brand-navy">
                  {industry.name}
                </h3>
                <p className="text-xs text-brand-slate leading-relaxed">
                  {industry.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OUR PROCESS (Image Reveal on Hover) */}
      <ProcessHoverReveal />

      {/* 9. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#081526] text-white py-20 lg:py-28">
        <Image
          src="/images/cta-growth-studio.jpg"
          alt="DIGITEE WORLD evening strategy studio desk with analytics laptop and planning notebook"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,21,38,0.68)_0%,rgba(8,21,38,0.34)_62%,rgba(8,21,38,0.62)_100%)]"
        />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <SplitTextHeading
            as="h2"
            splitBy="words"
            trigger="inView"
            text="Ready to Take Your Business to the Next Level?"
            className="font-editorial text-3xl sm:text-5xl font-medium leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
          />
          <p className="text-base text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
            Speak with our Kota team about your website, Google Business Profile,
            social media, paid advertising, branding, or AI enquiry workflow.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="dw-btn-primary px-6 py-3 text-sm"
            >
              <span>Request Free Consultation</span>
              <ArrowRight className="dw-btn-arrow h-4 w-4" />
            </Link>
            <WhatsAppAction
              variant="dark"
              label="WhatsApp Enquiry"
              message="General Business Consultation — DIGITEE WORLD"
            />
            <Link
              href="/contact#enquiry-form"
              className="dw-btn-outline-dark px-5 py-3 text-sm"
            >
              <span>Open Contact Form</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
