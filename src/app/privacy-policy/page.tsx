import type { Metadata } from "next";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.companyName} (${SITE_CONFIG.domain}).`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-brand-white py-14 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <ServiceBreadcrumbs items={[{ label: "Privacy Policy" }]} />

        <div className="space-y-3 border-b border-brand-border pb-6">
          <h1 className="font-editorial text-4xl font-medium text-brand-navy">
            Privacy Policy
          </h1>
          <p className="text-sm text-brand-slate">
            {SITE_CONFIG.companyName} ({SITE_CONFIG.domain}) · {SITE_CONFIG.location}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base text-brand-slate leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              1. Information Collected Through Forms
            </h2>
            <p>
              When you submit an enquiry or consultation form on{" "}
              {SITE_CONFIG.domain}, the site collects the contact and project
              details you enter: full name, business name, phone number, email
              address, required service, preferred contact method, and project
              requirements.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              2. Purpose &amp; Use
            </h2>
            <p>
              Submitted details are used solely to respond to your enquiry,
              prepare requested audits or project scopes, and communicate with
              you regarding DIGITEE WORLD services. We do not sell or rent user
              contact details to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              3. Storage &amp; Backend Processing
            </h2>
            <p>
              Form submissions are processed server-side via{" "}
              <code className="text-xs bg-brand-ice text-brand-navy px-1.5 py-0.5 rounded border border-brand-border">
                /api/leads
              </code>{" "}
              and stored only when an authorized backend integration (such as
              Supabase, email delivery, or webhook) is configured by the site
              owner.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              4. Contact &amp; Data Requests
            </h2>
            <p>
              For data access, correction, or privacy enquiries, contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-brand-blue underline"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              or call {SITE_CONFIG.phoneDisplay} ({SITE_CONFIG.location}).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
