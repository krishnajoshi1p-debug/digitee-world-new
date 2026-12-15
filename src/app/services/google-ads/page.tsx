import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Search } from "lucide-react";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { ServiceDetailFramework } from "@/components/services/ServiceDetailFramework";
import { ORIGINAL_EIGHT_SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Google Ads Agency in Kota",
  description:
    "Search Ads, keyword research, negative keyword hygiene, conversion tracking, and landing page alignment by DIGITEE WORLD in Kota, Rajasthan.",
  alternates: { canonical: "/services/google-ads" },
};

const GOOGLE_ADS_SCOPE = [
  "Search Ads",
  "Keyword Research",
  "Search Campaign Setup",
  "Ad Copywriting",
  "Campaign Management",
  "Conversion Tracking",
  "Landing Page Recommendations",
  "Negative Keyword Management",
  "Campaign Optimization",
  "Performance Reporting",
];

export default function GoogleAdsPage() {
  const googleMetaBundle = ORIGINAL_EIGHT_SERVICES.find(
    (s) => s.slug === "google-ads-meta"
  );

  return (
    <div className="bg-brand-white">
      {/* HERO */}
      <section className="border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <ServiceBreadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: "Google Ads" },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-brand-blue">
                Google Search &amp; YouTube Advertising
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy leading-tight">
                Reach customers at the exact moment they search for your service.
              </h1>
              <p className="text-base sm:text-lg text-brand-slate leading-relaxed">
                Google Search advertising connects your business with people
                actively looking for clinics, institutes, real estate, or
                industrial services. We structure campaigns carefully with
                negative keywords and conversion tracking—never promising fixed
                lead counts or guaranteed ROI.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#google-ads-enquiry"
                  className="dw-btn-primary px-6 py-3 text-sm"
                >
                  Request Google Ads Consultation
                </a>
                <Link
                  href="/services/google-shopping-ads"
                  className="dw-btn-secondary px-6 py-3 text-sm"
                >
                  <span>Looking for Google Shopping Ads?</span>
                  <ArrowRight className="dw-btn-arrow h-4 w-4" />
                </Link>
              </div>
              <p className="text-xs text-brand-slate">
                Independent agency — not affiliated with Google LLC.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-brand-border">
                <Image
                  src="/images/service-ads-ecommerce.jpg"
                  alt="Search advertising and conversion performance workstation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              {/* Search Ad Structure Demonstration */}
              <div className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-4">
              <div className="text-xs font-medium text-brand-navy">
                How Google Search Advertising Works (Illustrative Demo)
              </div>
              <div className="flex items-center gap-2 rounded border border-brand-border bg-brand-card px-3 py-2 text-xs text-brand-navy">
                <Search className="h-3.5 w-3.5 text-[#1A73E8]" />
                <span>service provider in kota</span>
              </div>
              <div className="rounded border border-brand-border bg-brand-card p-4 space-y-1.5">
                <span className="text-[11px] font-semibold text-brand-slate">
                  Sponsored · Illustrative Format
                </span>
                <div className="text-sm font-medium text-[#1A73E8]">
                  Relevant Headline Aligned With Search Intent
                </div>
                <p className="text-xs text-brand-slate leading-relaxed">
                  Clear service summary paired with a fast, matching landing
                  page and measurable conversion tracking.
                </p>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCOPE */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Google Ads services
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {GOOGLE_ADS_SCOPE.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-md border border-brand-border bg-brand-card px-4 py-3 text-sm text-brand-navy"
                >
                  <Check className="h-4 w-4 shrink-0 text-brand-blue mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
            <h2 className="font-editorial text-2xl font-medium text-brand-navy">
              Combined Google Ads + Meta scope
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              For businesses running multi-channel paid acquisition, our original
              Google Ads + Meta offering includes:
            </p>
            <ul className="space-y-2">
              {googleMetaBundle?.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2 text-sm text-brand-navy"
                >
                  <Check className="h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ServiceDetailFramework slug="google-ads" surface="white" />

      {/* ENQUIRY */}
      <section id="google-ads-enquiry" className="scroll-mt-24 bg-brand-ice py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm font-medium text-brand-blue">
              Search Campaign Planning
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Explore search demand for your services.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              We review keyword intent, negative keyword safeguards, and landing
              page readiness before you spend on clicks.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadCaptureForm
              defaultService="Google Ads"
              sourcePage="/services/google-ads"
              title="Google Ads Enquiry Form"
              subtitle="Share your target services and geographic service area."
              submitLabel="Request Google Ads Plan"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
