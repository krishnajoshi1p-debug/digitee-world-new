import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { ServiceDetailFramework } from "@/components/services/ServiceDetailFramework";

export const metadata: Metadata = {
  title: "Meta Ads Management (Facebook & Instagram)",
  description:
    "Structured Meta advertising across Facebook and Instagram: audience research, creative testing, lead generation, retargeting, and conversion tracking by DIGITEE WORLD.",
  alternates: { canonical: "/services/meta-ads" },
};

const META_SERVICES = [
  "Meta advertising strategy",
  "Facebook campaign management",
  "Instagram advertising",
  "Audience research",
  "Campaign structure",
  "Creative testing",
  "Ad copywriting",
  "Retargeting",
  "Lead generation campaigns",
  "Conversion tracking",
  "Campaign optimization",
  "Performance reporting",
];

const META_PROCESS = [
  "Business Understanding",
  "Audience Research",
  "Strategy",
  "Creative Production",
  "Campaign Setup",
  "Optimization",
  "Reporting",
];

export default function MetaAdsPage() {
  return (
    <div className="bg-brand-white">
      {/* HERO */}
      <section className="border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <ServiceBreadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: "Meta Ads" },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-brand-blue">
                Paid Social Advertising · Facebook &amp; Instagram
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy leading-tight">
                Structured Meta Ads built for qualified business enquiries.
              </h1>
              <p className="text-base sm:text-lg text-brand-slate leading-relaxed">
                Paid advertising across Facebook and Instagram works best when
                audience research, creative testing, and accurate conversion
                tracking operate as one disciplined system—with zero fabricated
                promises or hidden ad-spend markups.
              </p>
              <a
                href="#meta-enquiry"
                className="dw-btn-primary px-6 py-3 text-sm"
              >
                Request Advertising Consultation
              </a>
              <p className="text-xs text-brand-slate">
                DIGITEE WORLD is an independent agency and is not affiliated
                with Meta Platforms, Inc.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-brand-border">
                <Image
                  src="/images/service-social-reels.jpg"
                  alt="Creative video and reel production setup for Meta Ads creatives"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              {/* Realistic Campaign Architecture Mockup */}
              <div className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-brand-border pb-3">
                <span className="text-xs font-medium text-brand-navy">
                  Campaign Structure Example (Illustrative)
                </span>
                <span className="text-xs text-[#1877F2] font-medium">
                  Demo View
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="rounded border border-brand-border bg-brand-card p-3.5 space-y-1">
                  <div className="font-semibold text-brand-navy">
                    Campaign Level · Objective
                  </div>
                  <p className="text-brand-slate">
                    Lead Generation / WhatsApp Conversations / Website Conversions
                  </p>
                </div>
                <div className="rounded border border-brand-border bg-brand-card p-3.5 space-y-1">
                  <div className="font-semibold text-brand-navy">
                    Ad Set Level · Audience &amp; Placement
                  </div>
                  <p className="text-brand-slate">
                    Local radius targeting, interest segments &amp; warm
                    retargeting pools
                  </p>
                </div>
                <div className="rounded border border-brand-border bg-brand-card p-3.5 space-y-1">
                  <div className="font-semibold text-brand-navy">
                    Ad Level · Creative Testing
                  </div>
                  <p className="text-brand-slate">
                    Vertical reels, carousels, and clear call-to-action copy
                  </p>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ORGANIC VS PAID CLARITY + CAPABILITIES */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-2">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Organic Social Media Management
              </h2>
              <p className="text-sm text-brand-slate leading-relaxed">
                Builds long-term brand trust, consistent visual identity, and
                community engagement through regular posts, reels, and stories on
                your profile—without direct ad spend.
              </p>
            </div>
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-2">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Paid Meta Advertising (Facebook &amp; Instagram)
              </h2>
              <p className="text-sm text-brand-slate leading-relaxed">
                Uses dedicated ad budget to reach targeted local or regional
                audiences beyond your existing followers, paired with lead forms,
                retargeting, and conversion tracking. Also complements simple
                Instagram Boosting when structured funnel testing is needed.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              What is included in Meta Ads management
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {META_SERVICES.map((item) => (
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
        </div>
      </section>

      {/* CAMPAIGN PROCESS */}
      <section className="bg-brand-white border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-editorial text-3xl font-medium text-brand-navy">
            Campaign Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
            {META_PROCESS.map((step, i) => (
              <div
                key={step}
                className="border-t-2 border-brand-navy pt-4 space-y-1"
              >
                <div className="text-xs font-semibold text-brand-blue">
                  0{i + 1}
                </div>
                <div className="font-editorial text-base font-medium text-brand-navy">
                  {step}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceDetailFramework slug="meta-ads" surface="ice" />

      {/* ENQUIRY */}
      <section id="meta-enquiry" className="scroll-mt-24 bg-brand-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm font-medium text-brand-blue">
              Meta Ads Consultation
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Discuss your Meta advertising goals.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              Your Business Manager and ad account remain under your direct
              ownership while we manage strategy, creatives, and reporting.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadCaptureForm
              defaultService="Meta Ads"
              sourcePage="/services/meta-ads"
              title="Meta Ads Enquiry Form"
              subtitle="Share your business, target location, and campaign goals."
              submitLabel="Request Advertising Consultation"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
