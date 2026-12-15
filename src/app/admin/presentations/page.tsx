"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileDown,
  Presentation,
} from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import {
  DemoModeBanner,
  PendingBackendAction,
  StatusBadge,
} from "@/components/admin/AdminUi";
import { PRESENTATION_TEMPLATES } from "@/lib/ecosystem-mock";
import type {
  PresentationShareState,
  PresentationSlide,
  PresentationTemplateType,
} from "@/lib/ecosystem-types";

const TWELVE_WORKFLOW_STEPS = [
  "Select Client",
  "Business Info",
  "Industry",
  "Services",
  "Requirements",
  "Package",
  "Pricing Label",
  "Discount & Tax",
  "Template (11)",
  "Preview Deck",
  "Admin Review",
  "Generate PPT/PDF",
];

export default function AdminPresentationsBuilderPage() {
  const {
    presentations,
    clients,
    categories,
    services,
    packages,
    addPresentation,
    updatePresentationShareState,
  } = useEcosystem();

  const [step, setStep] = useState(1);
  const [clientId, setClientId] = useState(clients[3]?.id || clients[0]?.id || "cli-04");
  const selectedClient = clients.find((c) => c.id === clientId) || clients[0];

  const [businessInfo, setBusinessInfo] = useState(
    selectedClient?.location || "Kota, Rajasthan business seeking structured digital growth."
  );
  const [industry, setIndustry] = useState(
    selectedClient?.category || categories[0]?.name || "Clinics"
  );
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Google Business Profile Promotion",
    "Professional Website",
  ]);
  const [requirements, setRequirements] = useState(
    "Responsive digital storefront paired with local Maps visibility and monthly transparent reports."
  );
  const [selectedPackage, setSelectedPackage] = useState(
    packages[1]?.name || "Professional Website"
  );
  const [approvedPriceLabel, setApprovedPriceLabel] = useState(
    "Awaiting Final Owner Quotation Sign-off"
  );
  const [discountNote, setDiscountNote] = useState("None applied");
  const [taxNote, setTaxNote] = useState("GST configurable at invoicing stage");
  const [template, setTemplate] = useState<PresentationTemplateType>(
    "Custom Client Proposal"
  );
  const [slides, setSlides] = useState<PresentationSlide[]>([
    {
      id: "b-1",
      title: "DIGITEE WORLD Overview",
      subtitle: "FORCE (Strategy) · ENERGY (Consistency) · MOMENTUM (Data & Action)",
      bullets: [
        "AI-First Digital Marketing Company founded June 2022 in Kota & Indore",
        "Structured execution across Web, Local SEO, Branding & Performance Ads",
      ],
    },
    {
      id: "b-2",
      title: "Client Context & Objectives",
      subtitle: "Tailored Strategy Direction",
      bullets: [
        "Address industry discovery bottlenecks and mobile enquiry friction",
        "Preserve full client ownership of domain, ad accounts & GMB profiles",
      ],
    },
    {
      id: "b-3",
      title: "Recommended Services & Scope",
      subtitle: "Clear Deliverables & Exclusions",
      bullets: [
        "Dedicated onboarding checklist & milestone tracking",
        "Transparent reporting aligned to approved scope",
      ],
    },
  ]);

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [reviewState, setReviewState] =
    useState<PresentationShareState>("Draft");
  const [createdNotice, setCreatedNotice] = useState<string | null>(null);

  const toggleService = (name: string) => {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const moveSlide = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= slides.length) return;
    setSlides((prev) => {
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
    setActiveSlideIdx(target);
  };

  const handleSaveDeck = () => {
    const shareId = `share-demo-${103 + presentations.length}`;
    addPresentation({
      shareId,
      title: `${selectedClient?.businessName || "Client"} — ${template} (Demo)`,
      clientId,
      clientName: selectedClient?.businessName || "Sample Client",
      businessInfo,
      industry,
      selectedServices:
        selectedServices.length > 0 ? selectedServices : ["General Consultation"],
      requirements,
      selectedPackage,
      approvedPriceLabel,
      discountNote,
      taxNote,
      template,
      shareState: reviewState,
      passwordProtectedPreview: false,
      expiryDate: "2027-02-01",
      slides,
    });
    setCreatedNotice(
      `Presentation saved to frontend demo session (${shareId}). You can preview it immediately in the Client Presentation Portal.`
    );
  };

  const currentSlide = slides[activeSlideIdx] || slides[0];

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="PPT & Client Presentation Generator (Module 05 · 12-Step Builder)"
        detail="Configure client data, select from 11 presentation templates, reorder slides, inspect live preview, and set review states. Binary .pptx / PDF export awaits the future Backend Document Service."
      />

      {/* 12-Step Interactive Bar */}
      <div className="rounded-lg border border-brand-border bg-brand-card p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-brand-navy">
            12-Step Presentation Workflow
          </span>
          <span className="text-brand-blue font-medium">
            Step {step} of 12: {TWELVE_WORKFLOW_STEPS[step - 1]}
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
          {TWELVE_WORKFLOW_STEPS.map((label, idx) => {
            const num = idx + 1;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setStep(num)}
                className={`rounded px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors cursor-pointer ${
                  step === num
                    ? "bg-brand-blue text-white"
                    : "border border-brand-border bg-brand-ice text-brand-navy hover:border-brand-blue"
                }`}
              >
                {num}. {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Step Inputs */}
        <div className="lg:col-span-6 rounded-lg border border-brand-border bg-brand-card p-6 space-y-5">
          {step <= 4 ? (
            <div className="space-y-4">
              <h2 className="font-editorial text-xl font-medium text-brand-navy">
                Steps 1–4: Client, Business &amp; Service Scope
              </h2>
              <div className="space-y-1">
                <label className="text-xs font-medium text-brand-navy">
                  Step 1 · Select Client
                </label>
                <select
                  value={clientId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setClientId(id);
                    const c = clients.find((x) => x.id === id);
                    if (c) {
                      setIndustry(c.category);
                      setBusinessInfo(`${c.location} · ${c.category} business`);
                    }
                  }}
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                >
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.businessName}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-brand-navy">
                  Step 2 · Business Information Summary
                </label>
                <input
                  type="text"
                  value={businessInfo}
                  onChange={(e) => setBusinessInfo(e.target.value)}
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-brand-navy">
                  Step 3 · Industry Category
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-brand-navy block">
                  Step 4 · Select Included Services
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {services.map((svc) => (
                    <label
                      key={svc.id}
                      className="flex items-center gap-2 rounded border border-brand-border bg-brand-ice px-2.5 py-2 text-xs text-brand-navy cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(svc.name)}
                        onChange={() => toggleService(svc.name)}
                      />
                      <span>{svc.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {step >= 5 && step <= 8 ? (
            <div className="space-y-4">
              <h2 className="font-editorial text-xl font-medium text-brand-navy">
                Steps 5–8: Requirements, Package, Pricing &amp; Tax Config
              </h2>
              <div className="space-y-1">
                <label className="text-xs font-medium text-brand-navy">
                  Step 5 · Client Requirements
                </label>
                <textarea
                  rows={3}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-brand-navy">
                  Step 6 · Select Website / Service Package
                </label>
                <select
                  value={selectedPackage}
                  onChange={(e) => setSelectedPackage(e.target.value)}
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                >
                  {packages.map((pkg) => (
                    <option key={pkg.id} value={pkg.name}>
                      {pkg.name} ({pkg.pageScope})
                    </option>
                  ))}
                  <option value="Custom Multi-Service Retainer">
                    Custom Multi-Service Retainer
                  </option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-brand-navy">
                  Step 7 · Approved Pricing Label
                </label>
                <input
                  type="text"
                  value={approvedPriceLabel}
                  onChange={(e) => setApprovedPriceLabel(e.target.value)}
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-brand-navy">
                    Step 8a · Optional Discount Note
                  </label>
                  <input
                    type="text"
                    value={discountNote}
                    onChange={(e) => setDiscountNote(e.target.value)}
                    className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-brand-navy">
                    Step 8b · Tax Config Note
                  </label>
                  <input
                    type="text"
                    value={taxNote}
                    onChange={(e) => setTaxNote(e.target.value)}
                    className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                  />
                </div>
              </div>
            </div>
          ) : null}

          {step >= 9 ? (
            <div className="space-y-4">
              <h2 className="font-editorial text-xl font-medium text-brand-navy">
                Steps 9–12: Template, Slide Order, Review &amp; Export
              </h2>
              <div className="space-y-2">
                <label className="text-xs font-medium text-brand-navy block">
                  Step 9 · Choose Presentation Template (11 Templates)
                </label>
                <select
                  value={template}
                  onChange={(e) =>
                    setTemplate(e.target.value as PresentationTemplateType)
                  }
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                >
                  {PRESENTATION_TEMPLATES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-brand-navy block">
                  Step 10 · Slide Ordering &amp; Content Edit
                </label>
                <div className="space-y-2">
                  {slides.map((sl, i) => (
                    <div
                      key={sl.id}
                      className={`rounded border p-2.5 flex items-center justify-between gap-2 text-xs ${
                        activeSlideIdx === i
                          ? "border-brand-blue bg-brand-ice"
                          : "border-brand-border bg-brand-white"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveSlideIdx(i)}
                        className="text-left font-medium text-brand-navy flex-1 cursor-pointer"
                      >
                        Slide {i + 1}: {sl.title}
                      </button>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => moveSlide(i, -1)}
                          aria-label={`Move slide ${i + 1} up`}
                          className="p-1 rounded border border-brand-border text-brand-navy cursor-pointer"
                        >
                          <ArrowUp className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveSlide(i, 1)}
                          aria-label={`Move slide ${i + 1} down`}
                          className="p-1 rounded border border-brand-border text-brand-navy cursor-pointer"
                        >
                          <ArrowDown className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-brand-navy">
                  Step 11 · Admin Approval State
                </label>
                <select
                  value={reviewState}
                  onChange={(e) =>
                    setReviewState(e.target.value as PresentationShareState)
                  }
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                >
                  <option value="Draft">Draft</option>
                  <option value="Pending approval">Pending approval</option>
                  <option value="Approved">Approved</option>
                  <option value="Shared">Shared</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleSaveDeck}
                  className="dw-btn-primary px-4 py-2 text-xs"
                >
                  <Presentation className="h-3.5 w-3.5" />
                  <span>Save Deck Draft to UI State</span>
                </button>
                <PendingBackendAction
                  label="Step 12: Generate PPT / PDF"
                  actionDescription="Server-side PPTX & PDF document generation engine is pending Backend Phase."
                  icon={<FileDown className="h-3.5 w-3.5" />}
                />
              </div>

              {createdNotice ? (
                <div
                  role="status"
                  className="rounded border border-brand-border bg-brand-ice p-3 text-xs text-brand-navy"
                >
                  {createdNotice}
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Prev/Next Controls */}
          <div className="flex items-center justify-between border-t border-brand-border pt-4">
            <button
              type="button"
              disabled={step <= 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="dw-btn-secondary px-3.5 py-1.5 text-xs disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Previous Step</span>
            </button>
            <button
              type="button"
              disabled={step >= 12}
              onClick={() => setStep((s) => Math.min(12, s + 1))}
              className="dw-btn-primary px-3.5 py-1.5 text-xs disabled:opacity-40"
            >
              <span>Next Step</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Live Slide Canvas & Existing Decks */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-lg border border-brand-border bg-brand-band text-white p-6 space-y-5">
            <div className="flex items-center justify-between text-xs text-brand-on-dark">
              <span>{template} · Live Deck Preview</span>
              <span>
                Slide {activeSlideIdx + 1} / {slides.length}
              </span>
            </div>

            <div className="rounded border border-brand-border-dark bg-brand-navy-deep p-6 space-y-4 min-h-[250px]">
              <div className="text-[11px] font-semibold text-brand-cyan">
                {selectedClient?.businessName} · {industry}
              </div>
              <h3 className="font-editorial text-2xl font-medium text-white">
                {currentSlide?.title}
              </h3>
              <p className="text-xs text-brand-on-dark">
                {currentSlide?.subtitle}
              </p>
              <ul className="space-y-1.5 text-xs text-brand-on-dark pt-2">
                {currentSlide?.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
              <div className="pt-3 border-t border-brand-border-dark text-[11px] text-brand-on-dark/80 flex flex-wrap justify-between gap-2">
                <span>Package: {selectedPackage}</span>
                <span>Pricing: {approvedPriceLabel}</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setActiveSlideIdx((i) => Math.max(0, i - 1))}
                className="rounded border border-brand-border-dark px-3 py-1 text-white hover:bg-white/10 cursor-pointer"
              >
                Prev Slide
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSlideIdx((i) => Math.min(slides.length - 1, i + 1))
                }
                className="rounded border border-brand-border-dark px-3 py-1 text-white hover:bg-white/10 cursor-pointer"
              >
                Next Slide
              </button>
            </div>
          </div>

          {/* Saved Presentations List */}
          <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-lg font-medium text-brand-navy">
                Client Presentation Decks ({presentations.length})
              </h3>
              <Link
                href="/presentations"
                className="text-xs font-medium text-brand-ink-blue hover:underline"
              >
                Open Share Portal →
              </Link>
            </div>
            {presentations.map((pres) => (
              <div
                key={pres.id}
                className="rounded border border-brand-border bg-brand-ice p-3.5 text-xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-brand-navy">
                    {pres.title}
                  </span>
                  <StatusBadge status={pres.shareState} />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <select
                    aria-label={`Change share state for ${pres.title}`}
                    value={pres.shareState}
                    onChange={(e) =>
                      updatePresentationShareState(
                        pres.id,
                        e.target.value as PresentationShareState
                      )
                    }
                    className="rounded border border-brand-border bg-brand-white px-2 py-1 text-[11px] text-brand-navy"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Pending approval">Pending approval</option>
                    <option value="Approved">Approved</option>
                    <option value="Shared">Shared</option>
                    <option value="Expired">Expired</option>
                    <option value="Revoked">Revoked</option>
                  </select>
                  <Link
                    href={`/presentations/${pres.shareId}`}
                    className="inline-flex items-center gap-1 font-medium text-brand-ink-blue hover:underline"
                  >
                    <span>Preview Share Link</span>
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
