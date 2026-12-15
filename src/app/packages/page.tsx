import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ORIGINAL_EIGHT_SERVICES } from "@/lib/data";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { SplitTextHeading } from "@/components/SplitTextHeading";

export const metadata: Metadata = {
  title: "Website Packages — Basic, Professional & E-commerce",
  description:
    "Compare DIGITEE WORLD website packages: Basic Website (up to 5 pages), Professional Website (up to 15 pages), and E-commerce Website (unlimited products & admin dashboard).",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  const websitePackages = ORIGINAL_EIGHT_SERVICES.filter(
    (s) => s.categoryGroup === "package"
  );

  return (
    <div className="bg-brand-white">
      <section className="border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <ServiceBreadcrumbs items={[{ label: "Website Packages" }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-brand-blue">
              Website Packages
            </p>
            <SplitTextHeading
              as="h1"
              splitBy="words"
              trigger="mount"
              text="Basic, Professional & E-commerce Website Packages."
              className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy leading-tight"
            />
            <p className="text-base text-brand-slate leading-relaxed">
              Below are the exact features included in each DIGITEE WORLD
              website tier. Because project requirements vary by content volume,
              integrations, and custom design needs, pricing and timelines are
              confirmed clearly after your consultation rather than guessed.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {websitePackages.map((pkg, idx) => (
              <div
                key={pkg.slug}
                id={pkg.slug}
                className={`scroll-mt-24 rounded-lg border bg-brand-card overflow-hidden flex flex-col justify-between ${
                  idx === 1 ? "border-brand-blue" : "border-brand-border"
                }`}
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-brand-border bg-brand-ice">
                    <Image
                      src={pkg.imagePath}
                      alt={pkg.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-7 space-y-4">
                    <div className="flex items-center justify-between border-b border-brand-border pb-3">
                      <span className="text-xs font-semibold text-brand-blue">
                        Package 0{idx + 1}
                      </span>
                      <span className="text-xs text-brand-slate">
                        Quote on consultation
                      </span>
                    </div>

                    <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                      {pkg.title}
                    </h2>
                    <p className="text-sm text-brand-slate leading-relaxed">
                      {pkg.shortDescription}
                    </p>

                    <div className="pt-2 border-t border-brand-border">
                      <p className="text-xs font-semibold text-brand-navy mb-3">
                        Included Features
                      </p>
                      <ul className="space-y-2.5">
                        {pkg.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-brand-navy"
                          >
                            <Check className="h-4 w-4 shrink-0 text-brand-blue mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 space-y-3 pt-4 border-t border-brand-border">
                  <p className="text-xs text-brand-slate">
                    Final pricing &amp; delivery schedule require project
                    confirmation.
                  </p>
                  <Link
                    href={`/contact?service=${encodeURIComponent(pkg.title)}`}
                    className="dw-btn-primary w-full px-5 py-3 text-sm"
                  >
                    <span>Request {pkg.title} Quote</span>
                    <ArrowRight className="dw-btn-arrow h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-brand-border bg-brand-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-editorial text-xl font-medium text-brand-navy">
                Need ongoing marketing alongside your website?
              </h3>
              <p className="text-sm text-brand-slate">
                Combine any website package with Google Business Profile, Social
                Media Marketing, Branding, or Google/Meta Ads.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue hover:underline shrink-0"
            >
              <span>Explore Marketing Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
