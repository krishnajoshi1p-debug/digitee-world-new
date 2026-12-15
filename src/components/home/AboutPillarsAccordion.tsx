"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const ACCORDION_EASE = [0.22, 1, 0.36, 1] as const;

export interface AboutPillarItem {
  number: string;
  title: string;
  summary: string;
  details: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
}

export const ABOUT_PILLARS: AboutPillarItem[] = [
  {
    number: "01",
    title: "AI-assisted marketing",
    summary:
      "Practical AI support for enquiry handling, campaign research, and creative iteration.",
    details:
      "Faster initial replies to customer enquiries, structured lead qualification, CRM logging, and campaign research workflows built for growing businesses.",
    highlights: [
      "Prompt customer enquiry triage",
      "Structured lead capture & CRM sync",
      "Faster campaign & keyword research",
    ],
    image: "/images/agency-studio.jpg",
    imageAlt: "AI-assisted marketing analytics and workflow planning desk",
    href: "/ai-automation",
    ctaLabel: "Explore AI & Automation",
  },
  {
    number: "02",
    title: "Creative content production",
    summary:
      "Cohesive brand graphics, reels, video editing, and corporate collateral.",
    details:
      "Consistent visual storytelling across Instagram posts, vertical reels, video edits, brochures, and digital corporate identity materials.",
    highlights: [
      "Reels & short-form video editing",
      "Social media graphics & carousels",
      "Consistent brand visual identity",
    ],
    image: "/images/service-social-reels.jpg",
    imageAlt: "Creative social media reels and content production setup",
    href: "/services/social-media-marketing",
    ctaLabel: "Explore Social Media",
  },
  {
    number: "03",
    title: "Local business growth",
    summary:
      "Google Business Profile optimization, NAP consistency, and near-me discovery.",
    details:
      "Complete Google Business Profile optimization, local category & keyword targeting, weekly updates, citation building, and review workflows.",
    highlights: [
      "Google Maps & local SEO setup",
      "Weekly GMB posts & media updates",
      "Review replies & QR review stands",
    ],
    image: "/images/service-gbp-overview.jpg",
    imageAlt: "Local business discovery and Google Maps visibility optimization",
    href: "/services/google-business-profile",
    ctaLabel: "Explore Google Business Profile",
  },
  {
    number: "04",
    title: "Data-driven strategies",
    summary:
      "Decisions guided by search intent, audience behavior, and clean tracking.",
    details:
      "Competitor benchmarking, conversion tracking setup, Google Analytics & Search Console reporting, and ongoing campaign refinements.",
    highlights: [
      "Conversion & event tracking setup",
      "Search intent & competitor analysis",
      "Transparent monthly reporting",
    ],
    image: "/images/hero-studio.jpg",
    imageAlt: "Strategist reviewing business metrics and campaign planning notes",
    href: "/services",
    ctaLabel: "View Complete Catalogue",
  },
  {
    number: "05",
    title: "Website development",
    summary:
      "From starter 5-page sites and 15-page professional portals to full e-commerce storefronts.",
    details:
      "Mobile-responsive, SEO-structured builds tailored to your business stage—from Basic and Professional sites to unlimited-product E-commerce stores.",
    highlights: [
      "Basic, Professional & E-commerce tiers",
      "Mobile-responsive & SEO architecture",
      "WhatsApp, SSL & analytics setup",
    ],
    image: "/images/service-web-dev.jpg",
    imageAlt: "Responsive desktop and mobile website development showcase",
    href: "/services/website-development",
    ctaLabel: "Explore Website Development",
  },
  {
    number: "06",
    title: "Digital advertising",
    summary:
      "Structured Google Search, Google Shopping, and Meta Ads management.",
    details:
      "Intent-focused Google Search Ads, Merchant Center Shopping product feeds, and Facebook & Instagram ad campaigns engineered for qualified enquiries.",
    highlights: [
      "Google Search & Shopping Ads",
      "Meta (Facebook & Instagram) campaigns",
      "Audience targeting & creative testing",
    ],
    image: "/images/service-ads-ecommerce.jpg",
    imageAlt: "Performance advertising and e-commerce product campaign visuals",
    href: "/services/google-ads",
    ctaLabel: "Explore Paid Advertising",
  },
  {
    number: "07",
    title: "End-to-end digital solutions",
    summary:
      "One coordinated partner instead of disconnected freelancers and templates.",
    details:
      "Branding, web development, local SEO, social content, paid ads, and AI enquiry workflows operating together under one accountable Kota team.",
    highlights: [
      "Unified brand, web & growth team",
      "Custom strategy per industry",
      "Dedicated ongoing support",
    ],
    image: "/images/service-branding-nfc.jpg",
    imageAlt: "Complete branding collateral and NFC business card identity",
    href: "/contact",
    ctaLabel: "Book Free Consultation",
  },
];

interface AboutPillarsAccordionProps {
  /** Scroll-driven chapter index on pinned desktop viewports */
  scrollActiveIndex?: number | null;
}

export function AboutPillarsAccordion({
  scrollActiveIndex = null,
}: AboutPillarsAccordionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [clickedIndex, setClickedIndex] = useState<number | null>(null);

  const effectiveIndex =
    hoveredIndex !== null
      ? hoveredIndex
      : clickedIndex !== null
        ? clickedIndex
        : scrollActiveIndex;

  return (
    <div
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          setHoveredIndex(null);
        }
      }}
      className="bg-brand-card border border-brand-border rounded-lg divide-y divide-brand-border overflow-hidden"
    >
      {ABOUT_PILLARS.map((item, idx) => {
        const isOpen = effectiveIndex === idx;

        return (
          <div
            key={item.title}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                setHoveredIndex(idx);
              }
            }}
            className={`transition-colors duration-200 ${
              isOpen ? "bg-brand-ice/75 dark:bg-white/[0.035]" : ""
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                setHoveredIndex(null);
                setClickedIndex((prev) => (prev === idx ? null : idx));
              }}
              className="w-full px-5 py-3 flex items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-cyan"
            >
              <div className="flex items-baseline gap-4">
                <span
                  className={`text-xs font-semibold shrink-0 transition-colors duration-200 ${
                    isOpen ? "text-brand-cyan" : "text-brand-blue"
                  }`}
                >
                  {item.number}
                </span>
                <div className="space-y-0.5">
                  <h3 className="font-sans text-sm font-semibold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-brand-slate leading-snug">
                    {item.summary}
                  </p>
                </div>
              </div>

              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 mt-0.5 text-brand-slate transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-brand-blue" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: ACCORDION_EASE }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-4 pt-1 sm:pl-14">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-2.5 border-t border-brand-border/70">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.24, ease: ACCORDION_EASE }}
                        className="sm:col-span-5 relative aspect-[16/10] w-full overflow-hidden rounded-md border border-brand-border bg-brand-ice"
                      >
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, 220px"
                          className="object-cover"
                        />
                      </motion.div>

                      <div className="sm:col-span-7 space-y-2">
                        <p className="text-xs text-brand-slate leading-relaxed">
                          {item.details}
                        </p>
                        <ul className="space-y-1">
                          {item.highlights.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-center gap-2 text-xs text-brand-navy"
                            >
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-brand-cyan shrink-0"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-0.5">
                          <Link
                            href={item.href}
                            className="group inline-flex items-center gap-1.5 text-xs font-medium text-brand-blue hover:underline"
                          >
                            <span>{item.ctaLabel}</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
