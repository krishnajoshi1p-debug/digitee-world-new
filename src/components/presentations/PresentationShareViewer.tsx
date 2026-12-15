"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Lock,
  Printer,
  ShieldAlert,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { EmptyStatePanel, StatusBadge } from "@/components/admin/AdminUi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { formatInr } from "@/lib/ecosystem-mock";

export function PresentationShareViewer() {
  const params = useParams<{ shareId: string }>();
  const shareId = params?.shareId || "";
  const { presentations, proposals, quotations } = useEcosystem();

  const presentation = presentations.find((p) => p.shareId === shareId);
  const [unlockedDemo, setUnlockedDemo] = useState(false);
  const [passInput, setPassInput] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);

  if (!presentation) {
    return (
      <div className="min-h-screen bg-brand-ice p-8 flex items-center justify-center">
        <EmptyStatePanel
          title="Presentation Share Link Not Found"
          description="This demo share ID does not exist in current frontend state."
          action={
            <Link
              href="/presentations"
              className="dw-btn-primary px-4 py-2 text-xs"
            >
              View Available Presentations
            </Link>
          }
        />
      </div>
    );
  }

  const isBlockedState =
    presentation.shareState === "Expired" ||
    presentation.shareState === "Revoked";

  const linkedProposal = proposals.find(
    (pr) => pr.clientId === presentation.clientId
  );
  const linkedQuote = quotations.find(
    (qt) => qt.clientId === presentation.clientId
  );

  const handlePrint = () => {
    window.print();
  };

  if (presentation.passwordProtectedPreview && !unlockedDemo) {
    return (
      <div className="min-h-screen bg-brand-ice flex items-center justify-center p-4">
        <div className="max-w-md w-full rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
          <div className="flex items-center gap-2 text-brand-blue">
            <Lock className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wide">
              Demo Passcode Gate
            </span>
          </div>
          <h1 className="font-editorial text-2xl font-medium text-brand-navy">
            {presentation.title}
          </h1>
          <p className="text-xs text-brand-slate leading-relaxed">
            UI demonstration of optional client presentation passcode entry. Real
            passcode verification and encrypted token guards await Backend Phase.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setUnlockedDemo(true);
            }}
            className="space-y-3"
          >
            <input
              type="password"
              value={passInput}
              onChange={(e) => setPassInput(e.target.value)}
              placeholder="Enter any demo passcode to preview..."
              aria-label="Demo presentation passcode"
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
            <button type="submit" className="dw-btn-primary w-full py-2.5 text-xs">
              Open Demo Presentation Preview
            </button>
          </form>
          <Link
            href="/presentations"
            className="block text-center text-xs text-brand-ink-blue hover:underline"
          >
            Back to Share Hub
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-white text-brand-navy flex flex-col">
      {/* Top Bar (hidden on print) */}
      <header className="print:hidden border-b border-brand-border bg-brand-white px-4 sm:px-6 lg:px-8 py-3">
        <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandLogo />
            <StatusBadge status={presentation.shareState} />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="dw-btn-secondary px-3.5 py-1.5 text-xs"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Presentation</span>
            </button>
            <Link
              href="/presentations"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink-blue hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Presentations</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-8 space-y-8 flex-1">
        {isBlockedState ? (
          <div className="rounded-lg border border-amber-600/35 bg-brand-ice p-8 text-center space-y-3">
            <ShieldAlert className="h-7 w-7 text-amber-700 mx-auto" />
            <h1 className="font-editorial text-2xl font-medium text-brand-navy">
              Presentation Link {presentation.shareState} (Demo UI State)
            </h1>
            <p className="text-sm text-brand-slate max-w-lg mx-auto">
              This link is marked <strong>{presentation.shareState}</strong>. In
              production (Backend Phase), expired or revoked share URLs are
              blocked server-side.
            </p>
            <Link href="/presentations" className="dw-btn-primary px-4 py-2 text-xs">
              Return to Presentation Hub
            </Link>
          </div>
        ) : (
          <>
            {/* Cover Header */}
            <section className="rounded-lg border border-brand-border bg-brand-band text-white p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-brand-cyan">
                <span>
                  {SITE_CONFIG.companyName} · {presentation.template}
                </span>
                <span>Prepared for {presentation.clientName}</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-white">
                {presentation.title}
              </h1>
              <p className="text-sm text-brand-on-dark max-w-3xl leading-relaxed">
                {presentation.businessInfo} — {presentation.requirements}
              </p>
              <div className="text-xs text-brand-on-dark/80">
                FORCE (Strategy) · ENERGY (Consistency) · MOMENTUM (Data &amp; Action)
              </div>
            </section>

            {/* Interactive Slide Deck + All Slides Print View */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                  Presentation Slides ({presentation.slides.length})
                </h2>
                <div className="print:hidden flex flex-wrap gap-1.5">
                  {presentation.slides.map((sl, i) => (
                    <button
                      key={sl.id}
                      type="button"
                      onClick={() => setActiveSlide(i)}
                      className={`rounded px-3 py-1 text-xs font-medium cursor-pointer ${
                        activeSlide === i
                          ? "bg-brand-blue text-white"
                          : "border border-brand-border bg-brand-ice text-brand-navy"
                      }`}
                    >
                      Slide {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {presentation.slides.map((slide, idx) => (
                  <article
                    key={slide.id}
                    className={`rounded-lg border border-brand-border bg-brand-card p-6 space-y-3 ${
                      idx === activeSlide ? "ring-1 ring-brand-blue" : "hidden print:block"
                    }`}
                  >
                    <div className="text-xs font-semibold text-brand-blue">
                      Slide 0{idx + 1} · {presentation.industry}
                    </div>
                    <h3 className="font-editorial text-2xl font-medium text-brand-navy">
                      {slide.title}
                    </h3>
                    <p className="text-sm text-brand-slate">{slide.subtitle}</p>
                    <ul className="space-y-2 pt-2">
                      {slide.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-sm text-brand-navy"
                        >
                          <Check className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Selected Services, Approved Proposal & Client Quotation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-3">
                <h2 className="font-editorial text-xl font-medium text-brand-navy">
                  Selected Services &amp; Package
                </h2>
                <div className="text-xs font-semibold text-brand-blue">
                  Package: {presentation.selectedPackage}
                </div>
                <ul className="space-y-1.5 text-sm text-brand-navy">
                  {presentation.selectedServices.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
                {linkedProposal ? (
                  <p className="text-xs text-brand-slate pt-2 border-t border-brand-border">
                    Linked Proposal: {linkedProposal.summary}
                  </p>
                ) : null}
              </section>

              <section className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-3">
                <h2 className="font-editorial text-xl font-medium text-brand-navy">
                  Client-Facing Commercial Summary
                </h2>
                <div className="text-sm font-medium text-brand-navy">
                  {presentation.approvedPriceLabel}
                </div>
                <p className="text-xs text-brand-slate">
                  Discount Note: {presentation.discountNote} · {presentation.taxNote}
                </p>
                {linkedQuote ? (
                  <div className="rounded border border-brand-border bg-brand-card p-3 text-xs space-y-1">
                    <div className="font-semibold text-brand-navy">
                      {linkedQuote.quoteNumber} ({linkedQuote.status})
                    </div>
                    {linkedQuote.items.map((it) => (
                      <div key={it.id} className="flex justify-between text-brand-slate">
                        <span>{it.serviceName}</span>
                        <span>{formatInr(it.quantity * it.unitPriceInr)}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>
            </div>

            {/* Footer Contact Block */}
            <section className="rounded-lg border border-brand-border bg-brand-card p-6 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div>
                <div className="font-editorial text-lg font-medium text-brand-navy">
                  {SITE_CONFIG.companyName} — {SITE_CONFIG.location}
                </div>
                <div className="text-brand-slate">
                  Phone: {SITE_CONFIG.phoneDisplay} · Email: {SITE_CONFIG.email}
                </div>
              </div>
              <a
                href={buildWhatsAppUrl(`Hi Digitee World, reviewing presentation: ${presentation.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="print:hidden dw-btn-primary px-4 py-2 text-xs"
              >
                Discuss on WhatsApp
              </a>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
