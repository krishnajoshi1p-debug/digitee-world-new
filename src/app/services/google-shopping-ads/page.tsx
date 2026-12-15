import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, ShoppingBag } from "lucide-react";
import { ORIGINAL_EIGHT_SERVICES } from "@/lib/data";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { ServiceDetailFramework } from "@/components/services/ServiceDetailFramework";

export const metadata: Metadata = {
  title: "Google Shopping Ads Management",
  description:
    "Google Merchant Center setup, product feed optimization, product listings on Google, conversion tracking, and ROI-focused Shopping Ads by DIGITEE WORLD.",
  alternates: { canonical: "/services/google-shopping-ads" },
};

export default function GoogleShoppingAdsPage() {
  const shoppingService = ORIGINAL_EIGHT_SERVICES.find(
    (s) => s.slug === "google-shopping-ads"
  );

  return (
    <div className="bg-brand-white">
      {/* HERO */}
      <section className="border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <ServiceBreadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: "Google Shopping Ads" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-brand-blue">
                E-commerce Product Visibility
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy leading-tight">
                Showcase your products directly in Google Shopping results.
              </h1>
              <p className="text-base sm:text-lg text-brand-slate leading-relaxed">
                For online stores and retail brands, Google Shopping Ads places
                your product image, title, price, and store name in front of
                shoppers searching to buy—powered by a clean Google Merchant
                Center product feed.
              </p>
              <a
                href="#shopping-enquiry"
                className="dw-btn-primary px-6 py-3 text-sm"
              >
                Request Shopping Ads Consultation
              </a>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-brand-border">
                <Image
                  src="/images/service-ads-ecommerce.jpg"
                  alt="E-commerce product catalog and Merchant Center feed optimization desk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              {/* Product Listing Demonstration */}
              <div className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-brand-border pb-3 text-xs">
                <span className="font-medium text-brand-navy">
                  Product Listing Demonstration (Demo Only)
                </span>
                <span className="text-brand-blue font-medium">
                  Illustrative Card
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "Sample Product A", note: "Optimized Title + GTIN" },
                  { name: "Sample Product B", note: "Clean Image + Feed Sync" },
                ].map((prod) => (
                  <div
                    key={prod.name}
                    className="rounded border border-brand-border bg-brand-card p-3 space-y-2"
                  >
                    <div className="h-20 rounded-sm bg-brand-ice flex items-center justify-center">
                      <ShoppingBag className="h-6 w-6 text-brand-blue" />
                    </div>
                    <div className="text-xs font-medium text-brand-navy">
                      {prod.name}
                    </div>
                    <div className="text-[11px] text-brand-slate">
                      {prod.note}
                    </div>
                    <div className="text-[11px] text-brand-blue font-medium">
                      Demo Price Field
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOPPING VS SEARCH + COMPLETE INVENTORY */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-2">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Google Shopping Ads vs. General Search Ads
              </h2>
              <p className="text-sm text-brand-slate leading-relaxed">
                <strong className="text-brand-navy">
                  General Google Search Ads
                </strong>{" "}
                rely on keyword lists and text-based ads to drive enquiries or
                service bookings.{" "}
                <strong className="text-brand-navy">Google Shopping Ads</strong>{" "}
                use your structured product feed in Google Merchant Center so
                Google automatically displays product photos, pricing, and
                availability for retail queries.
              </p>
              <Link
                href="/services/google-ads"
                className="inline-block pt-1 text-xs font-medium text-brand-blue hover:underline"
              >
                Compare with Google Search Ads →
              </Link>
            </div>

            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-2">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Built for E-commerce Catalogs
              </h2>
              <p className="text-sm text-brand-slate leading-relaxed">
                Clean product titles, accurate inventory sync, policy-compliant
                Merchant Center setup, and purchase conversion tracking ensure
                your catalog stays eligible and measurable.
              </p>
              <Link
                href="/packages#ecommerce-website"
                className="inline-block pt-1 text-xs font-medium text-brand-blue hover:underline"
              >
                View E-commerce Website Package →
              </Link>
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Complete Google Shopping Ads deliverables
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {shoppingService?.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 rounded-md border border-brand-border bg-brand-card px-4 py-3 text-sm text-brand-navy"
                >
                  <Check className="h-4 w-4 shrink-0 text-brand-blue mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ServiceDetailFramework slug="google-shopping-ads" surface="white" />

      {/* ENQUIRY */}
      <section id="shopping-enquiry" className="scroll-mt-24 bg-brand-ice py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm font-medium text-brand-blue">
              Merchant Center &amp; Feed Setup
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Prepare your store for Google Shopping.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              Share your e-commerce platform and product catalog size to discuss
              Merchant Center readiness and Shopping campaign setup.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadCaptureForm
              defaultService="Google Shopping Ads"
              sourcePage="/services/google-shopping-ads"
              title="Google Shopping Ads Enquiry"
              subtitle="Tell us about your online store and product categories."
              submitLabel="Request Shopping Ads Consultation"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
