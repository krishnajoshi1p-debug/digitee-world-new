import type { Metadata } from "next";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { PortfolioFilterGrid } from "@/components/PortfolioFilterGrid";
import { SplitTextHeading } from "@/components/SplitTextHeading";

export const metadata: Metadata = {
  title: "Portfolio & Demonstration Showcases",
  description:
    "Explore DIGITEE WORLD demonstration showcases across Website Development, E-commerce, Social Media Marketing, Branding, Google Business Profile, and Digital Advertising.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <div className="bg-brand-white">
      <section className="border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <ServiceBreadcrumbs items={[{ label: "Portfolio" }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-brand-blue">
              Portfolio &amp; Case Architecture
            </p>
            <SplitTextHeading
              as="h1"
              splitBy="words"
              trigger="mount"
              text="Structured digital showcases across industries."
              className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy leading-tight"
            />
            <p className="text-base text-brand-slate leading-relaxed">
              The items below are clearly labelled as demonstration projects
              showing how DIGITEE WORLD approaches websites, local SEO, social
              media, branding, and e-commerce feeds. Verified client case
              studies and screenshots will replace demo labels once supplied.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-ice py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioFilterGrid />
        </div>
      </section>
    </div>
  );
}
