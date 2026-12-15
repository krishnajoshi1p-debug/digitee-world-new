import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ORIGINAL_EIGHT_SERVICES } from "@/lib/data";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { WebDevInteractiveGallery } from "@/components/services/WebDevInteractiveGallery";
import { ServiceDetailFramework } from "@/components/services/ServiceDetailFramework";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";

export const metadata: Metadata = {
  title: "Website Development Company in Kota",
  description:
    "We don't just build websites. We build digital experiences. Business, corporate, healthcare, educational, real estate, e-commerce, SaaS, and AI-integrated websites by DIGITEE WORLD.",
  alternates: { canonical: "/services/website-development" },
};

const WEB_SERVICES = [
  "Business Websites",
  "Corporate Websites",
  "E-commerce Websites",
  "Healthcare Websites",
  "Educational Websites",
  "Real Estate Websites",
  "Landing Pages",
  "Portfolio Websites",
  "Custom Web Applications",
  "Admin Dashboards",
  "SaaS Development",
  "Website Redesign",
  "Website Maintenance",
  "SEO-Friendly Development",
  "AI-Integrated Websites",
];

const DEV_PROCESS = [
  { step: "01", title: "Planning", desc: "Scope, architecture & content hierarchy" },
  { step: "02", title: "UI/UX Design", desc: "Editorial layouts, wireframes & usability" },
  { step: "03", title: "Development", desc: "Next.js, React, TypeScript & integrations" },
  { step: "04", title: "Testing", desc: "Mobile responsiveness, forms & SEO checks" },
  { step: "05", title: "Deployment", desc: "Production hosting, SSL & domain setup" },
  { step: "06", title: "Maintenance", desc: "Ongoing updates, backups & support" },
];

export default function WebsiteDevelopmentPage() {
  const websitePackages = ORIGINAL_EIGHT_SERVICES.filter(
    (s) => s.categoryGroup === "package"
  );

  return (
    <div className="bg-brand-white">
      {/* HERO */}
      <section className="bg-hero-bg text-hero-ink border-b border-hero-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-xs text-hero-muted">
            <Link href="/" className="hover:text-hero-ink">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/services" className="hover:text-hero-ink">
              Services
            </Link>{" "}
            / <span className="text-hero-ink font-medium">Website Development</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-hero-eyebrow">
                Website Development &amp; Web Engineering
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-hero-ink leading-tight">
                We Don&apos;t Just Build Websites. We Build Digital Experiences.
              </h1>
              <p className="text-base sm:text-lg text-hero-muted leading-relaxed">
                From structured 5-page local business websites and 15-page
                professional portals to full e-commerce storefronts and custom
                dashboards, we engineer fast, accessible websites built to convert
                visitors into genuine enquiries.
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <a
                  href="#website-enquiry"
                  className="dw-btn-primary px-6 py-3 text-sm"
                >
                  Start a Website Project
                </a>
                <Link
                  href="/packages"
                  className="dw-btn-secondary px-6 py-3 text-sm"
                >
                  Compare Website Packages
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-hero-border">
                <Image
                  src="/images/service-web-dev.jpg"
                  alt="Desktop monitor and smartphone showing modern corporate website design"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15 WEBSITE SERVICES */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <ServiceBreadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: "Website Development" },
            ]}
          />
          <div className="max-w-2xl space-y-2">
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Website types &amp; engineering capabilities
            </h2>
            <p className="text-sm text-brand-slate">
              Every build prioritizes semantic HTML, mobile responsiveness,
              search readiness, and clean enquiry workflows.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WEB_SERVICES.map((service) => (
              <div
                key={service}
                className="flex items-center gap-3 rounded-md border border-brand-border bg-brand-card px-4 py-3.5 text-sm font-medium text-brand-navy"
              >
                <Check className="h-4 w-4 shrink-0 text-brand-blue" />
                <span>{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ORIGINAL 3 WEBSITE PACKAGE CATEGORIES */}
      <section className="bg-brand-white border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-editorial text-3xl font-medium text-brand-navy">
                Website package categories
              </h2>
              <p className="text-sm text-brand-slate">
                Complete original scope for Basic, Professional, and E-commerce
                builds. Pricing is confirmed after scoping your specific needs.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue hover:underline"
            >
              <span>Full Package Comparison</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {websitePackages.map((pkg) => (
              <div
                key={pkg.slug}
                className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-4"
              >
                <h3 className="font-editorial text-2xl font-medium text-brand-navy">
                  {pkg.title}
                </h3>
                <p className="text-sm text-brand-slate">{pkg.shortDescription}</p>
                <ul className="space-y-2 pt-2 border-t border-brand-border">
                  {pkg.features.map((feat) => (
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
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PREVIEW GALLERY */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WebDevInteractiveGallery />
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="bg-brand-white border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-editorial text-3xl font-medium text-brand-navy">
            Planning → UI/UX Design → Development → Testing → Deployment → Maintenance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {DEV_PROCESS.map((p) => (
              <div
                key={p.step}
                className="border-t-2 border-brand-navy pt-4 space-y-1.5"
              >
                <span className="text-xs font-semibold text-brand-blue">
                  {p.step}
                </span>
                <h3 className="font-editorial text-lg font-medium text-brand-navy">
                  {p.title}
                </h3>
                <p className="text-xs text-brand-slate">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceDetailFramework slug="website-development" surface="ice" />

      {/* PROJECT ENQUIRY FORM */}
      <section id="website-enquiry" className="scroll-mt-24 bg-brand-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm font-medium text-brand-blue">
              Project Scoping
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Tell us about the website you want to build.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              Select your website type, share required pages or features, and
              let us know your approximate budget range.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadCaptureForm
              defaultService="Website Development (Custom / Web App)"
              sourcePage="/services/website-development"
              showBudget
              showWebsiteType
              title="Website Project Enquiry Form"
              subtitle="All fields are validated before submission."
              submitLabel="Submit Website Enquiry"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
