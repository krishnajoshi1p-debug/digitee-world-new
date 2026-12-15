import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  INDUSTRIES,
  ORIGINAL_POSITIONING_POINTS,
  WHY_CHOOSE_US,
} from "@/lib/data";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { SplitTextHeading } from "@/components/SplitTextHeading";
import { AboutHorizontalSection } from "@/components/about/AboutHorizontalSection";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About DIGITEE WORLD",
  description:
    "Founded in June 2022, DIGITEE WORLD is an AI-First Digital Marketing Company from Kota & Indore built on the Physics of Business Growth (Strategy, Consistency, Data & Action).",
  alternates: { canonical: "/about" },
};

const REGISTRATIONS = [
  {
    title: "MSME Registered",
    issuer: "Ministry of MSME, Govt. of India",
  },
  {
    title: "Sanstha Aadhaar",
    issuer: "Rajasthan Business Register, Govt. of Rajasthan",
  },
  {
    title: "ISO 9001 Certified",
    issuer: "Quality Management Standard",
  },
  {
    title: "NSIC Registered",
    issuer: "National Small Industries Corporation",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-brand-white">
      {/* HERO */}
      <section className="bg-hero-bg text-hero-ink border-b border-hero-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-xs text-hero-muted">
            <Link href="/" className="hover:text-hero-ink">
              Home
            </Link>{" "}
            / <span className="text-hero-ink font-medium">About Us</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-hero-eyebrow">
                Founded {SITE_CONFIG.founded} · {SITE_CONFIG.location}
              </p>
              <SplitTextHeading
                as="h1"
                splitBy="words"
                trigger="mount"
                text="We don't just market businesses — we engineer their growth."
                className="font-editorial text-4xl sm:text-5xl font-medium text-hero-ink leading-tight"
              />
              <p className="text-base sm:text-lg text-hero-muted leading-relaxed">
                DIGITEE WORLD is a full-service AI-first digital marketing
                company from Kota &amp; Indore, helping startups and established
                brands grow with strategy, consistency, and data-driven action.
              </p>
              <p className="text-xs text-hero-muted">
                &ldquo;We don&apos;t just market businesses — we engineer their
                growth.&rdquo; — Chanchal Singh, Founder &amp; CEO
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-hero-border">
                <Image
                  src="/images/agency-studio.jpg"
                  alt="DIGITEE WORLD studio desk with strategy notebook and analytics laptop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHYSICS OF BUSINESS GROWTH FRAMEWORK */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <ServiceBreadcrumbs items={[{ label: "About Us" }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-medium text-brand-blue">
                Our Framework
              </p>
              <h2 className="font-editorial text-3xl font-medium text-brand-navy">
                Physics of Business Growth
              </h2>
              <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
                Growth follows three disciplined forces: clear strategy,
                consistent creative and technical execution, and data-driven
                optimization that compounds over time.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-md border border-brand-border bg-brand-card p-3.5">
                  <div className="text-xs font-semibold text-brand-blue">
                    FORCE
                  </div>
                  <div className="text-sm font-medium text-brand-navy mt-1">
                    Strategy
                  </div>
                </div>
                <div className="rounded-md border border-brand-border bg-brand-card p-3.5">
                  <div className="text-xs font-semibold text-brand-blue">
                    ENERGY
                  </div>
                  <div className="text-sm font-medium text-brand-navy mt-1">
                    Consistency
                  </div>
                </div>
                <div className="rounded-md border border-brand-border bg-brand-card p-3.5">
                  <div className="text-xs font-semibold text-brand-blue">
                    MOMENTUM
                  </div>
                  <div className="text-sm font-medium text-brand-navy mt-1">
                    Data &amp; Action
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ORIGINAL_POSITIONING_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-2"
                >
                  <h3 className="font-editorial text-xl font-medium text-brand-navy">
                    {point.title}
                  </h3>
                  <p className="text-sm text-brand-slate leading-relaxed">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL SCROLL SHOWCASE — ABOUT US & TEAM */}
      <AboutHorizontalSection />

      {/* REGISTRATIONS & PROCESS */}
      <section className="bg-brand-white border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-6">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-brand-navy">
              Official Registrations &amp; Credentials
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {REGISTRATIONS.map((reg) => (
                <div
                  key={reg.title}
                  className="rounded-md border border-brand-border bg-brand-card p-4 space-y-1"
                >
                  <div className="text-sm font-semibold text-brand-navy">
                    {reg.title}
                  </div>
                  <div className="text-xs text-brand-slate">{reg.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-6 border-t border-brand-border">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-brand-navy">
              How we work with our clients
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

      {/* SECTORS + CTA */}
      <section className="bg-brand-band text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h2 className="font-editorial text-3xl font-medium text-white">
                Industries we work with
              </h2>
              <p className="text-sm text-brand-on-dark">
                Tailored digital strategies for local businesses in Kota &amp;
                Indore and growing brands across India.
              </p>
            </div>
            <Link
              href="/contact"
              className="dw-btn-primary px-5 py-3 text-sm shrink-0"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="dw-btn-arrow h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.name}
                className="rounded border border-brand-border-dark bg-brand-navy-deep px-4 py-3 text-sm text-brand-on-dark"
              >
                {ind.name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
