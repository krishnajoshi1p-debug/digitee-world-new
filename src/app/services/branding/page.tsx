import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { ORIGINAL_EIGHT_SERVICES } from "@/lib/data";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { ServiceDetailFramework } from "@/components/services/ServiceDetailFramework";

export const metadata: Metadata = {
  title: "Branding & Corporate Identity Agency in Kota",
  description:
    "Logo design, digital business cards, NFC business cards, brochure design, social creatives, banners, corporate identity, brand strategy, and WhatsApp marketing by DIGITEE WORLD.",
  alternates: { canonical: "/services/branding" },
};

const BRANDING_GALLERY_CATEGORIES = [
  {
    title: "Logo presentations (Demo Showcase)",
    detail:
      "Primary logotype, secondary lockup, clear-space rules, and monochrome usage guidelines.",
  },
  {
    title: "Brand identity systems (Demo Showcase)",
    detail:
      "Unified colour palette, typography pairing, and layout standards across print and web.",
  },
  {
    title: "Digital & NFC business cards (Demo Showcase)",
    detail:
      "Tap-ready NFC cards and shareable digital profile links for instant contact saving.",
  },
  {
    title: "Corporate brochures (Demo Showcase)",
    detail:
      "Editorial multi-page print and PDF brochures structured for real estate, healthcare, and B2B.",
  },
  {
    title: "Social media designs (Demo Showcase)",
    detail:
      "Cohesive post and carousel frameworks aligned to your brand identity.",
  },
  {
    title: "Promotional banners & creatives (Demo Showcase)",
    detail:
      "Print hoardings, showroom banners, and campaign launch assets.",
  },
];

export default function BrandingPage() {
  const brandingService = ORIGINAL_EIGHT_SERVICES.find(
    (s) => s.slug === "branding"
  );

  return (
    <div className="bg-brand-white">
      {/* HERO */}
      <section className="border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <ServiceBreadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: "Branding" },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-brand-blue">
                Brand Strategy &amp; Visual Identity
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy leading-tight">
                Visual identity that creates recognition, consistency, and trust.
              </h1>
              <p className="text-base sm:text-lg text-brand-slate leading-relaxed">
                Customers decide how trustworthy a business feels before they read
                a single word of a brochure or website. We craft cohesive brand
                identities spanning logo design, corporate stationery, NFC &amp;
                digital business cards, brochures, and promotional assets.
              </p>
              <a
                href="#branding-enquiry"
                className="dw-btn-primary px-6 py-3 text-sm"
              >
                Start a Branding Project
              </a>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-brand-border">
                <Image
                  src="/images/service-branding-nfc.jpg"
                  alt="Corporate branding stationery with NFC business card and folded brochure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE ORIGINAL BRANDING INVENTORY */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Complete branding deliverables
            </h2>
            <p className="text-sm text-brand-slate">
              Preserving every branding service from logo systems to NFC cards
              and corporate collateral.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {brandingService?.features.map((feat) => (
              <div
                key={feat}
                className="flex items-center gap-3 rounded-md border border-brand-border bg-brand-card px-5 py-4 text-sm font-medium text-brand-navy"
              >
                <Check className="h-4 w-4 shrink-0 text-brand-blue" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NFC & SMART NETWORKING PRODUCTS (Verified Official Store Pricing) */}
      <section className="bg-brand-white border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-medium text-brand-blue">
              Smart Networking &amp; Review Hardware
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              NFC Cards &amp; Digital Business Hardware
            </h2>
            <p className="text-sm text-brand-slate">
              Official product pricing listed by DIGITEE WORLD for instant
              contact sharing and customer Google review collection.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                name: "NFC Business Card",
                price: "₹1,499",
                mrp: "₹2,499",
                discount: "40% OFF",
              },
              {
                name: "NFC Smart Ring XZ",
                price: "₹2,999",
                mrp: "₹4,999",
                discount: "40% OFF",
              },
              {
                name: "Digital Google Review Card",
                price: "₹999",
                mrp: "₹1,799",
                discount: "44% OFF",
              },
              {
                name: "NFC Tap + QR Code",
                price: "₹1,299",
                mrp: "₹2,299",
                discount: "43% OFF",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-lg border border-brand-border bg-brand-ice p-5 space-y-2"
              >
                <div className="text-xs font-semibold text-brand-blue">
                  {item.discount}
                </div>
                <h3 className="font-editorial text-xl font-medium text-brand-navy">
                  {item.name}
                </h3>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-lg font-semibold text-brand-navy">
                    {item.price}
                  </span>
                  <span className="text-xs text-brand-slate line-through">
                    {item.mrp}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL GALLERY */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-brand-blue">
              Demonstration Structure (Verified client branding galleries will
              populate as assets are supplied)
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Brand system presentation categories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BRANDING_GALLERY_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-3"
              >
                <div className="h-24 rounded border border-brand-border bg-brand-card flex items-center justify-center text-xs text-brand-slate">
                  Brand Asset Presentation Frame
                </div>
                <h3 className="font-editorial text-xl font-medium text-brand-navy">
                  {cat.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {cat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceDetailFramework slug="branding" surface="ice" />

      {/* ENQUIRY */}
      <section id="branding-enquiry" className="scroll-mt-24 bg-brand-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm font-medium text-brand-blue">
              Brand Consultation
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Create a consistent identity for your business.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              Let us know whether you need a new logo system, NFC/digital
              business cards, corporate brochures, or a full rebrand.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadCaptureForm
              defaultService="Branding"
              sourcePage="/services/branding"
              title="Branding Enquiry Form"
              subtitle="Share your business background and required brand collateral."
              submitLabel="Request Branding Consultation"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
