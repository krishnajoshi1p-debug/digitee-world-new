import React from "react";
import { CheckCircle2, HelpCircle, Info, Users, XCircle } from "lucide-react";
import { SERVICE_DETAIL_SPECS, type ServiceDetailSpec } from "@/lib/service-details-data";

interface ServiceDetailFrameworkProps {
  slug: ServiceDetailSpec["slug"];
  surface?: "white" | "ice";
}

export function ServiceDetailFramework({
  slug,
  surface = "white",
}: ServiceDetailFrameworkProps) {
  const spec = SERVICE_DETAIL_SPECS[slug];
  const sectionBg = surface === "ice" ? "bg-brand-ice" : "bg-brand-white";

  return (
    <section className={`${sectionBg} border-b border-brand-border py-14 lg:py-20`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Why & Problems Solved */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm font-medium text-brand-blue">
              Business Clarity &amp; Fit
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy leading-snug">
              Why businesses need this service &amp; what problems it solves
            </h2>
            <p className="text-sm sm:text-base text-brand-slate leading-relaxed">
              {spec.whyBusinessNeedsIt}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-brand-navy">
                <CheckCircle2 className="h-4 w-4 text-brand-blue shrink-0" />
                <span>Problems Solved</span>
              </div>
              <ul className="space-y-2 text-sm text-brand-slate">
                {spec.problemsSolved.map((item) => (
                  <li key={item} className="leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-brand-navy">
                <Users className="h-4 w-4 text-brand-cyan shrink-0" />
                <span>Who Needs This Service</span>
              </div>
              <ul className="space-y-2 text-sm text-brand-slate">
                {spec.whoNeedsIt.map((item) => (
                  <li key={item} className="leading-relaxed">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Client Inputs Required & Exclusions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-brand-navy">
              <Info className="h-4 w-4 text-brand-blue shrink-0" />
              <span>Information Required From Client</span>
            </div>
            <ul className="space-y-2 text-sm text-brand-slate">
              {spec.clientInputsRequired.map((item) => (
                <li key={item} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-brand-navy">
              <XCircle className="h-4 w-4 text-brand-slate shrink-0" />
              <span>Excluded / Optional Items (Scoped Transparently)</span>
            </div>
            <ul className="space-y-2 text-sm text-brand-slate">
              {spec.excludedOrOptional.map((item) => (
                <li key={item} className="leading-relaxed">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Service FAQs */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-brand-navy">
            <HelpCircle className="h-4 w-4 text-brand-blue shrink-0" />
            <span>Frequently Asked Questions</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {spec.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-2"
              >
                <h3 className="font-editorial text-lg font-medium text-brand-navy">
                  {faq.q}
                </h3>
                <p className="text-sm text-brand-slate leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
