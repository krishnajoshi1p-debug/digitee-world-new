import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { SplitTextHeading } from "@/components/SplitTextHeading";
import { AiConsultantWidget } from "@/components/ai/AiConsultantWidget";

export const metadata: Metadata = {
  title: "AI & Business Automation Solutions",
  description:
    "Explore DIGITEE WORLD's AI-first workflow architecture: Customer Enquiry, AI Assistant, Lead Capture, CRM, Follow-up, and Reporting.",
  alternates: { canonical: "/ai-automation" },
};

const WORKFLOW_STAGES = [
  {
    step: "01",
    stage: "Customer Enquiry",
    value:
      "Captures enquiries initiated from your website contact forms, search campaigns, or messaging links.",
    status: "Service offered & implemented on site forms",
  },
  {
    step: "02",
    stage: "AI Assistant",
    value:
      "Answers routine questions (timings, services, location) promptly and asks structured intake questions.",
    status: "Custom service configured per client business",
  },
  {
    step: "03",
    stage: "Lead Capture",
    value:
      "Validates contact info, service requirement, and preferred contact method before forwarding.",
    status: "Implemented in DIGITEE WORLD enquiry pipeline",
  },
  {
    step: "04",
    stage: "CRM",
    value:
      "Organizes enquiries into structured records so your team can track status without lost spreadsheets.",
    status: "Configured via Supabase / client CRM webhook",
  },
  {
    step: "05",
    stage: "Follow-up",
    value:
      "Supports scheduled reminders and prompt human handover so warm prospects receive timely responses.",
    status: "Proposed & configurable per client workflow",
  },
  {
    step: "06",
    stage: "Reporting",
    value:
      "Summarizes enquiry volume by source page and service category to guide marketing decisions.",
    status: "Custom reporting setup offered as service",
  },
];

const CAPABILITY_STATUS = {
  implemented: [
    "Validated multi-page lead capture forms with spam honeypot protection",
    "Server-side API validation and structured Supabase / webhook routing (when configured via env)",
    "Contextual service pre-selection from packages and service pages",
  ],
  offered: [
    "AI-assisted customer support chat configured on your business knowledge base",
    "Automated lead capture and CRM synchronization (HubSpot, Sheets, or Supabase)",
    "AI-assisted content drafting, video scripting, and creative workflows",
    "Structured follow-up reminders and appointment intake flows",
  ],
  proposed: [
    "Deep multi-channel autonomous WhatsApp + voice + ERP workflows scoped individually for enterprise clients",
    "Custom internal AI reporting dashboards tailored to client datasets",
  ],
};

export default function AiAutomationPage() {
  return (
    <div className="bg-brand-white">
      {/* HERO */}
      <section className="border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <ServiceBreadcrumbs items={[{ label: "AI & Automation" }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-medium text-brand-blue">
                AI-First Marketing &amp; Process Automation
              </p>
              <SplitTextHeading
                as="h1"
                splitBy="words"
                trigger="mount"
                text="Practical AI workflows that help businesses respond faster and stay organized."
                className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy leading-tight"
              />
              <p className="text-base sm:text-lg text-brand-slate leading-relaxed">
                We focus on practical business automation—helping teams capture
                enquiries cleanly, respond consistently, and reduce manual
                follow-up gaps. Below, we clearly separate what is already built,
                what we configure for clients, and what is scoped per project.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-brand-border">
                <Image
                  src="/images/agency-studio.jpg"
                  alt="Digital analytics and automated marketing strategy workstation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="bg-brand-ice border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Customer Enquiry → AI Assistant → Lead Capture → CRM → Follow-up → Reporting
            </h2>
            <p className="text-sm text-brand-slate">
              How each stage contributes practical value to local and regional
              businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKFLOW_STAGES.map((item) => (
              <div
                key={item.stage}
                className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-brand-blue">
                    Stage {item.step}
                  </span>
                  <span className="text-brand-slate">{item.status}</span>
                </div>
                <h3 className="font-editorial text-xl font-medium text-brand-navy">
                  {item.stage}
                </h3>
                <p className="text-sm text-brand-slate leading-relaxed">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSPARENCY BREAKDOWN */}
      <section className="bg-brand-white border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-editorial text-3xl font-medium text-brand-navy">
            Capability clarity: built vs. offered vs. custom-scoped
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <h3 className="font-sans text-base font-semibold text-brand-navy">
                1. Existing implemented capabilities
              </h3>
              <ul className="space-y-2.5">
                {CAPABILITY_STATUS.implemented.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-brand-navy"
                  >
                    <Check className="h-4 w-4 shrink-0 text-brand-blue mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <h3 className="font-sans text-base font-semibold text-brand-navy">
                2. Services DIGITEE WORLD offers clients
              </h3>
              <ul className="space-y-2.5">
                {CAPABILITY_STATUS.offered.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-brand-navy"
                  >
                    <Check className="h-4 w-4 shrink-0 text-brand-blue mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <h3 className="font-sans text-base font-semibold text-brand-navy">
                3. Future / custom-scoped capabilities
              </h3>
              <ul className="space-y-2.5">
                {CAPABILITY_STATUS.proposed.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-brand-navy"
                  >
                    <Check className="h-4 w-4 shrink-0 text-brand-cyan mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE AI SERVICE CONSULTANT (DEMO) */}
      <section
        id="ai-consultant"
        className="scroll-mt-24 bg-brand-ice border-b border-brand-border py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-sm font-medium text-brand-blue">
              Interactive Service Advisor (Module 13 Demo)
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Explore service recommendations before requesting a quote
            </h2>
          </div>
          <AiConsultantWidget />
        </div>
      </section>

      {/* ENQUIRY */}
      <section id="ai-enquiry" className="scroll-mt-24 bg-brand-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm font-medium text-brand-blue">
              Workflow Consultation
            </p>
            <h2 className="font-editorial text-3xl font-medium text-brand-navy">
              Discuss an automation workflow for your enquiry desk.
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              Tell us which channels you currently receive enquiries on and what
              manual steps slow your team down.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadCaptureForm
              defaultService="AI & Automation"
              sourcePage="/ai-automation"
              title="AI & Automation Consultation"
              subtitle="Share your current enquiry channels and workflow goals."
              submitLabel="Request Workflow Consultation"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
