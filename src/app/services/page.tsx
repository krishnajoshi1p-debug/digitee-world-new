import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import {
  ORIGINAL_EIGHT_SERVICES,
  ORIGINAL_POSITIONING_POINTS,
} from "@/lib/data";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Digital Marketing & Website Services in Kota",
  description:
    "Explore DIGITEE WORLD's complete 8-category service catalogue: Basic, Professional & E-commerce Websites, Social Media Marketing, Branding, Google Ads + Meta, Google Shopping Ads, and Google Business Profile.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="bg-brand-white">
      <section className="bg-hero-bg text-hero-ink border-b border-hero-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-xs text-hero-muted">
            <Link href="/" className="hover:text-hero-ink">
              Home
            </Link>{" "}
            / <span className="text-hero-ink font-medium">Services</span>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-hero-eyebrow">
              Complete Service Catalogue · {SITE_CONFIG.location}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-hero-ink leading-tight">
              Eight structured service categories for complete digital growth.
            </h1>
            <p className="text-base text-hero-muted leading-relaxed">
              Every service category below reflects the complete DIGITEE WORLD
              inventory. Where services naturally intersect—such as organic
              social media management, paid boosting, Search Ads, and Google
              Shopping Ads—we explain how each deliverable differs so you choose
              only what fits your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Complete 8-Category Inventory */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ORIGINAL_EIGHT_SERVICES.map((service, idx) => (
              <div
                key={service.slug}
                className="rounded-lg border border-brand-border bg-brand-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-brand-border bg-brand-ice">
                    <Image
                      src={service.imagePath}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between border-b border-brand-border pb-3">
                      <span className="text-xs font-semibold text-brand-blue">
                        Service 0{idx + 1}
                      </span>
                      <span className="text-xs text-brand-slate">
                        {service.categoryGroup === "package"
                          ? "Website Package"
                          : "Marketing & Growth"}
                      </span>
                    </div>

                    <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                      {service.title}
                    </h2>
                    <p className="text-sm text-brand-slate leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-2">
                      {service.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-brand-navy"
                        >
                          <Check className="h-4 w-4 shrink-0 text-brand-blue mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-brand-border flex items-center justify-between">
                  <Link
                    href={service.route}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue hover:underline"
                  >
                    <span>View {service.title}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Direct Links to Dedicated Pages */}
          <div className="rounded-lg border border-brand-border bg-brand-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Need Custom Web Engineering or Dedicated Meta Ads?
              </h2>
              <p className="text-sm text-brand-slate">
                Explore our specialized pages for custom web applications and
                full-funnel Instagram &amp; Facebook advertising.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services/website-development"
                className="dw-btn-secondary px-4 py-2.5 text-sm"
              >
                Website Development
              </Link>
              <Link
                href="/services/meta-ads"
                className="dw-btn-primary px-4 py-2.5 text-sm"
              >
                Meta Ads
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clarifying Overlapping Terms + Positioning */}
      <section className="bg-brand-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <ServiceBreadcrumbs items={[{ label: "Services Overview" }]} />
          <div className="max-w-2xl space-y-2">
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Understanding how overlapping services fit together
            </h2>
            <p className="text-sm text-brand-slate">
              Clear distinctions so you understand what is included in each plan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                pair: "Instagram Boosting vs. Meta Ads",
                explain:
                  "Instagram Boosting promotes an existing post directly for quick local reach, while full Meta Ads builds structured lead forms, audience testing, retargeting, and conversion tracking.",
              },
              {
                pair: "Facebook Campaign vs. Meta Ads",
                explain:
                  "Facebook Campaigns focus on Facebook feed, marketplace, and local reach placements; Meta Ads coordinates placements across both Facebook and Instagram from one campaign architecture.",
              },
              {
                pair: "Shopping Ads vs. Google Shopping Ads",
                explain:
                  "Within Google Ads + Meta packages, Shopping Ads integrates product campaigns alongside Search; the dedicated Google Shopping Ads service covers full Merchant Center setup and feed optimization.",
              },
              {
                pair: "Social Media Marketing vs. Optimization",
                explain:
                  "Social Media Marketing covers ongoing content strategy, reels, and campaigns; Social Media Optimization focuses on profile bios, highlights, keywords, and discoverability.",
              },
              {
                pair: "SEO Friendly Structure vs. Advanced SEO Setup",
                explain:
                  "Basic websites include clean URLs, mobile speed, and semantic headings; Professional websites add schema markup, Search Console integration, and deeper metadata.",
              },
            ].map((item) => (
              <div
                key={item.pair}
                className="rounded-lg border border-brand-border p-5 space-y-2"
              >
                <h3 className="font-sans text-sm font-semibold text-brand-navy">
                  {item.pair}
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {item.explain}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-brand-border">
            {ORIGINAL_POSITIONING_POINTS.map((p) => (
              <div key={p.title} className="space-y-1">
                <h3 className="font-sans text-sm font-semibold text-brand-navy">
                  {p.title}
                </h3>
                <p className="text-xs text-brand-slate">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
