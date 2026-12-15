"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Lock, ShieldAlert } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggleButton } from "@/components/ThemeToggleButton";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import type { PresentationShareState } from "@/lib/ecosystem-types";

const SHARE_STATES: PresentationShareState[] = [
  "Draft",
  "Pending approval",
  "Approved",
  "Shared",
  "Expired",
  "Revoked",
];

export default function PresentationsHubPage() {
  const { presentations, updatePresentationShareState } = useEcosystem();
  const [stateFilter, setStateFilter] = useState<string>("All");

  const filtered = presentations.filter(
    (p) => stateFilter === "All" || p.shareState === stateFilter
  );

  return (
    <div className="min-h-screen bg-brand-ice text-brand-navy flex flex-col">
      {/* Portal Header */}
      <header className="bg-brand-white border-b border-brand-border px-4 sm:px-6 lg:px-8 py-3">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo />
            <span className="hidden sm:inline text-xs font-semibold text-brand-blue">
              Client Presentation &amp; Share Portal
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/presentations"
              className="dw-btn-secondary px-3.5 py-1.5 text-xs"
            >
              PPT Builder (Admin)
            </Link>
            <Link
              href="/"
              className="text-xs font-medium text-brand-navy hover:text-brand-ink-blue"
            >
              Public Site
            </Link>
            <ThemeToggleButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6 flex-1">
        <DemoModeBanner
          title="Controlled Presentation Sharing Interface (Module 10 · Security Notice)"
          detail="Share-link statuses (Draft, Pending approval, Approved, Shared, Expired, Revoked), expiry dates, password flags, and access log placeholders are frontend-only UI demonstrations. Server-side token enforcement and access logging belong strictly to Backend Phase."
        />

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStateFilter("All")}
              className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                stateFilter === "All"
                  ? "bg-brand-blue text-white"
                  : "border border-brand-border bg-brand-card text-brand-navy"
              }`}
            >
              All Decks ({presentations.length})
            </button>
            {SHARE_STATES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStateFilter(st)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  stateFilter === st
                    ? "bg-brand-blue text-white"
                    : "border border-brand-border bg-brand-card text-brand-navy"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <Link
            href="/admin/presentations"
            className="dw-btn-primary px-4 py-2 text-xs"
          >
            <span>Open 12-Step PPT Builder</span>
            <ArrowRight className="dw-btn-arrow h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Share Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((pres) => (
            <div
              key={pres.id}
              className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-brand-blue">
                      {pres.template} · {pres.industry}
                    </div>
                    <h2 className="font-editorial text-xl font-medium text-brand-navy mt-0.5">
                      {pres.title}
                    </h2>
                  </div>
                  <StatusBadge status={pres.shareState} />
                </div>

                <p className="text-xs text-brand-slate leading-relaxed">
                  Client: {pres.clientName} · {pres.businessInfo}
                </p>

                <div className="rounded border border-brand-border bg-brand-ice p-3 text-[11px] text-brand-slate space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Share ID: {pres.shareId}</span>
                    <span>Expires: {pres.expiryDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-brand-navy">
                    <Lock className="h-3 w-3 text-brand-blue" />
                    <span>
                      {pres.passwordProtectedPreview
                        ? "Password UI Gate Enabled (Server auth pending)"
                        : "Direct Link Preview (Server token pending)"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-brand-border text-xs">
                <select
                  aria-label={`Share status for ${pres.title}`}
                  value={pres.shareState}
                  onChange={(e) =>
                    updatePresentationShareState(
                      pres.id,
                      e.target.value as PresentationShareState
                    )
                  }
                  className="rounded border border-brand-border bg-brand-white px-2.5 py-1.5 text-xs text-brand-navy"
                >
                  {SHARE_STATES.map((s) => (
                    <option key={s} value={s}>
                      State: {s}
                    </option>
                  ))}
                </select>

                <Link
                  href={`/presentations/${pres.shareId}`}
                  className="dw-btn-primary px-4 py-2 text-xs"
                >
                  <span>Open Client View</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-brand-border bg-brand-card p-5 flex items-start gap-3 text-xs text-brand-slate">
          <ShieldAlert className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
          <p>
            <strong>Security Boundary:</strong> Presentation links automatically
            omit internal strategist notes and internal cost margins. Password
            hashing, expiry enforcement, and access logs require Backend Phase.
          </p>
        </div>
      </main>
    </div>
  );
}
