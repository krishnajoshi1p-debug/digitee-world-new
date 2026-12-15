import type { Metadata } from "next";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${SITE_CONFIG.companyName} (${SITE_CONFIG.domain}).`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-brand-white py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <ServiceBreadcrumbs items={[{ label: "Terms & Conditions" }]} />

        <div className="space-y-3 border-b border-brand-border pb-6">
          <h1 className="font-editorial text-4xl font-medium text-brand-navy">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-brand-slate">
            {SITE_CONFIG.companyName} ({SITE_CONFIG.domain}) · {SITE_CONFIG.location}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-brand-slate leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              1. Service Scope &amp; Proposals
            </h2>
            <p>
              All website development, digital marketing, branding, Google
              Business Profile, and AI automation engagements are governed by
              mutually agreed written proposals detailing deliverables, fees,
              and timelines.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              2. Independent Third-Party Platforms
            </h2>
            <p>
              Search engines, maps listings, and advertising platforms (such as
              Google and Meta) are independent third-party platforms.{" "}
              {SITE_CONFIG.companyName} does not guarantee specific search
              ranking positions, fixed review counts, or platform-controlled ad
              delivery outcomes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              3. Intellectual Property
            </h2>
            <p>
              All demonstration showcases labelled as &quot;Demo&quot; on this
              site are illustrative examples owned by {SITE_CONFIG.companyName}.
              Client project deliverables are transferred upon completion of
              agreed milestones.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              4. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These terms are governed by the laws of India, with exclusive
              jurisdiction of the courts in Kota, Rajasthan. For support or
              contract questions, contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-brand-blue underline"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              or {SITE_CONFIG.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
