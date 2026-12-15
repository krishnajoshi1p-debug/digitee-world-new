import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { GbpInteractiveTools } from "@/components/services/GbpInteractiveTools";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { ServiceDetailFramework } from "@/components/services/ServiceDetailFramework";
import { PORTFOLIO_PROJECTS } from "@/lib/data";
import { PortfolioMockupPreview } from "@/components/PortfolioMockupPreview";

export const metadata: Metadata = {
  title: "Google Business Profile Services in Kota",
  description:
    "Get discovered by customers near you. Google Business Profile setup, local SEO, NAP consistency, review management, QR stands, and monthly reporting by DIGITEE WORLD.",
  alternates: { canonical: "/services/google-business-profile" },
};

const GBP_CORE_SERVICES = [
  "Google Business Profile setup",
  "Business profile optimization",
  "Local SEO",
  "Business category optimization",
  "Keyword research",
  "Business description writing",
  "Product and service listings",
  "Regular Google Business Profile posts",
  "Photo and video optimization",
  "Review management",
  "Google review QR stand solutions",
  "Local competitor analysis",
  "Performance reporting",
];

const ORIGINAL_GMB_INVENTORY = [
  "Google Business Profile Optimization",
  "Google Maps Ranking",
  "Local SEO & Keyword Optimization",
  "NAP (Name, Address & Phone) Setup",
  "High Quality Backlinks",
  "Local Citation Building",
  "Weekly GMB Posts & Updates",
  "Photo & Video Optimization",
  "Review Management & Replies",
  "Products & Services Optimization",
  "Competitor Analysis",
  "Monthly Performance Report",
];

const GBP_FAQS = [
  {
    q: "Do you guarantee #1 rankings on Google Maps?",
    a: "No. Local search rankings depend on Google's own algorithms, searcher proximity, relevance, and business prominence. We focus on complete, policy-compliant optimization and consistent activity rather than unrealistic guarantees.",
  },
  {
    q: "What is NAP consistency and why does it matter?",
    a: "NAP stands for Name, Address, and Phone number. Keeping these details identical across your website, Google Business Profile, and local citations reinforces trust with search engines and prevents customer confusion.",
  },
  {
    q: "How do Google review QR stands help?",
    a: "A branded reception or counter QR stand lets satisfied walk-in customers scan and leave genuine feedback directly on your profile—without buying or fabricating reviews.",
  },
];

export default function GoogleBusinessProfilePage() {
  const relatedDemo = PORTFOLIO_PROJECTS.filter(
    (p) =>
      p.previewType === "gbp" ||
      p.industry === "Healthcare" ||
      p.industry === "Education"
  );

  return (
    <div className="bg-brand-white">
      {/* HERO */}
      <section className="border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <ServiceBreadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: "Google Business Profile" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-brand-blue">
                Google Business Profile &amp; Local SEO
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy leading-tight">
                Get Discovered by Customers Near You.
              </h1>
              <p className="text-base sm:text-lg text-brand-slate leading-relaxed max-w-2xl">
                When local customers search on Google Search and Google Maps for
                services in Kota, your business profile is often their very
                first impression. We structure your listing for accuracy,
                discoverability, and customer confidence.
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                <a
                  href="#free-profile-audit"
                  className="dw-btn-primary px-6 py-3 text-sm"
                >
                  Request Free Profile Audit
                </a>
                <a
                  href="#local-dashboard"
                  className="dw-btn-secondary px-6 py-3 text-sm"
                >
                  View Demonstration Dashboard
                </a>
              </div>
              <p className="text-xs text-brand-slate">
                DIGITEE WORLD is an independent digital marketing agency and is
                not affiliated with Google LLC.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-brand-border">
                <Image
                  src="/images/service-gbp-overview.jpg"
                  alt="Laptop and smartphone displaying Google Business Profile listing, Maps location pin, and optimization checklist"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-4">
                <h2 className="font-editorial text-xl font-medium text-brand-navy">
                  How customers find local businesses on Search &amp; Maps
                </h2>
              <div className="space-y-3 text-sm text-brand-slate">
                <p>
                  <strong className="font-semibold text-brand-navy">
                    1. Relevance:
                  </strong>{" "}
                  Primary and secondary categories, keyword-aligned descriptions,
                  and structured product/service entries help match search queries.
                </p>
                <p>
                  <strong className="font-semibold text-brand-navy">
                    2. Distance &amp; Accuracy:
                  </strong>{" "}
                  Verified map pins, consistent Name, Address &amp; Phone (NAP),
                  and local citations support regional clarity.
                </p>
                <p>
                  <strong className="font-semibold text-brand-navy">
                    3. Prominence &amp; Trust:
                  </strong>{" "}
                  Authentic photos, regular profile updates, timely review
                  replies, and reputable local backlinks strengthen customer
                  choice.
                </p>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DEMONSTRATION SECTION */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GbpInteractiveTools />
        </div>
      </section>

      {/* COMPLETE SERVICES INVENTORY */}
      <section className="bg-brand-white border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-5">
              <h2 className="font-editorial text-3xl font-medium text-brand-navy">
                Local optimization &amp; profile management scope
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GBP_CORE_SERVICES.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-brand-navy"
                  >
                    <Check className="h-4 w-4 shrink-0 text-brand-blue mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-5">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Original GMB promotion deliverables
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ORIGINAL_GMB_INVENTORY.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-brand-navy"
                  >
                    <Check className="h-4 w-4 shrink-0 text-brand-blue mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-brand-border">
            <div className="space-y-2">
              <h3 className="font-editorial text-xl font-medium text-brand-navy">
                Profile optimization process
              </h3>
              <p className="text-sm text-brand-slate leading-relaxed">
                Audit current listing health, correct NAP and category mismatches,
                write clear descriptions, and upload structured services and
                media.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-editorial text-xl font-medium text-brand-navy">
                Local SEO &amp; citations
              </h3>
              <p className="text-sm text-brand-slate leading-relaxed">
                Align website location signals with reputable directory citations
                and quality local backlinks to support regional discovery.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-editorial text-xl font-medium text-brand-navy">
                Review management workflow
              </h3>
              <p className="text-sm text-brand-slate leading-relaxed">
                Provide reception QR stands for genuine customer feedback and
                draft courteous, brand-aligned replies to reviews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DEMO SHOWCASES & FAQ */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-brand-navy">
                Demonstration showcases
              </h2>
              <Link
                href="/portfolio"
                className="text-sm font-medium text-brand-blue hover:underline"
              >
                View portfolio
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedDemo.slice(0, 3).map((project) => (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  className="rounded-lg border border-brand-border bg-brand-card p-4 space-y-3 hover:border-brand-blue transition-colors"
                >
                  <PortfolioMockupPreview project={project} compact />
                  <h3 className="font-editorial text-lg font-medium text-brand-navy">
                    {project.title}
                  </h3>
                  <p className="text-xs text-brand-slate">{project.summary}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-6 pt-6 border-t border-brand-border">
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-brand-navy">
              Frequently asked questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GBP_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-2"
                >
                  <h3 className="font-sans text-sm font-semibold text-brand-navy">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServiceDetailFramework slug="google-business-profile" surface="white" />

      {/* AUDIT FORM */}
      <section id="free-profile-audit" className="scroll-mt-24 bg-brand-ice py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm font-medium text-brand-blue">
              Free Profile Audit
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Request an honest review of your Google Business Profile.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              Share your business name and city, and our team will check your
              categories, NAP consistency, service listings, and local gaps.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadCaptureForm
              defaultService="Google Business Profile (GMB) Promotion"
              sourcePage="/services/google-business-profile"
              title="Request a Free Profile Audit"
              subtitle="We will review your current local presence and share actionable next steps."
              submitLabel="Request Profile Audit"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
