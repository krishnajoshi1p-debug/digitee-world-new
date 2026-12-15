import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ORIGINAL_EIGHT_SERVICES } from "@/lib/data";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { BrandLogo } from "./BrandLogo";
import { MotionToggleButton } from "./MotionToggleButton";

const COPYRIGHT_YEAR = 2026;

const SOCIAL_LABELS: Record<string, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  linkedin: "LinkedIn",
  x: "X",
};

const CREDENTIALS = [
  "MSME Registered",
  "Sanstha Aadhaar",
  "ISO 9001 Certified",
  "NSIC Registered",
];

export function Footer() {
  const verifiedSocialEntries = Object.entries(SITE_CONFIG.socialLinks);

  return (
    <footer className="mt-auto bg-brand-band text-brand-on-dark border-t border-brand-border-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        {/* Top Editorial CTA Band */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-10 border-b border-brand-border-dark">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-brand-cyan">
              {SITE_CONFIG.tagline} · Kota &amp; Indore
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-white leading-snug">
              Ready to build a clearer, stronger digital presence?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="dw-btn-primary px-5 py-3 text-sm"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="dw-btn-arrow h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="dw-btn-outline-dark px-5 py-3 text-sm"
            >
              <span>WhatsApp: {SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Main Balanced 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary & Offices */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo inverted />
            <p className="text-sm text-brand-on-dark leading-relaxed max-w-sm">
              A full-service AI-first digital marketing company from Kota &amp;
              Indore. Helping startups and brands grow with strategy,
              consistency, and data-driven action.
            </p>

            <div className="space-y-2.5 text-xs sm:text-sm text-brand-on-dark pt-1">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  <span>Kota:</span>
                  <a
                    href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, "")}`}
                    className="text-white hover:text-brand-cyan transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <span className="text-brand-on-dark/50">|</span>
                  <span>Indore:</span>
                  <a
                    href={`tel:${SITE_CONFIG.secondaryPhoneDisplay.replace(/\s+/g, "")}`}
                    className="text-white hover:text-brand-cyan transition-colors"
                  >
                    {SITE_CONFIG.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-brand-cyan shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-white hover:text-brand-cyan transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-brand-cyan shrink-0" />
                <span>{SITE_CONFIG.workingHours}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2 pt-1">
              {verifiedSocialEntries.map(([network, url]) => (
                <a
                  key={network}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded border border-brand-border-dark bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-brand-on-dark hover:border-brand-cyan hover:text-white transition-colors"
                >
                  <span>{SOCIAL_LABELS[network] ?? network}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-75" />
                </a>
              ))}
            </div>
          </div>

          {/* All 8 Original Service Categories */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-white">
              Services &amp; Packages
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-brand-on-dark">
              {ORIGINAL_EIGHT_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.route}
                    className="hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services/website-development"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Website Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/meta-ads"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Meta Ads
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links (Public Navigation Only) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-on-dark">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Website Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-automation"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  AI &amp; Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Credentials & Direct Office Maps */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-white">
              Credentials &amp; Offices
            </h3>
            <ul className="space-y-1.5 text-xs text-brand-on-dark">
              {CREDENTIALS.map((cred) => (
                <li key={cred} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan shrink-0" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 space-y-2 text-xs">
              {SITE_CONFIG.offices.map((office) => (
                <a
                  key={office.label}
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded border border-brand-border-dark bg-white/[0.03] px-3 py-2 text-brand-on-dark hover:border-brand-cyan hover:text-white transition-colors"
                >
                  <span className="truncate">{office.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Controls */}
        <div className="pt-8 border-t border-brand-border-dark flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-brand-on-dark">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>
              © {COPYRIGHT_YEAR} {SITE_CONFIG.companyName} ({SITE_CONFIG.domain}). All rights reserved.
            </p>
            <span className="hidden sm:inline text-brand-on-dark/40">·</span>
            <span className="text-[11px] tracking-wide text-brand-on-dark/80">
              MORE VISIBILITY • MORE ENGAGEMENT • MORE SALES.
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <MotionToggleButton />
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
