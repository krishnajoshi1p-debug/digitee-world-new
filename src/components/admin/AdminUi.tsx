"use client";

import React, { useState } from "react";
import { AlertCircle, Database, Info, Lock } from "lucide-react";

export function DemoModeBanner({
  title = "Frontend-Only Demo Workspace",
  detail = "Changes made here update temporary in-browser UI state only. Production database, auth, email, and document export engines are queued for the Backend Integration Phase.",
}: {
  title?: string;
  detail?: string;
}) {
  return (
    <div className="rounded-lg border border-brand-border bg-brand-ice px-4 py-3 flex items-start gap-3 text-xs sm:text-sm">
      <Database className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
      <div className="space-y-0.5">
        <div className="font-semibold text-brand-navy">{title}</div>
        <p className="text-brand-slate leading-relaxed">{detail}</p>
      </div>
    </div>
  );
}

export function StatusBadge({
  status,
}: {
  status: string;
}) {
  const s = status.toLowerCase();
  let tone =
    "border-brand-border bg-brand-ice text-brand-navy";

  if (
    s.includes("completed") ||
    s.includes("approved") ||
    s.includes("won") ||
    s.includes("present") ||
    s.includes("converted") ||
    s.includes("shared")
  ) {
    tone =
      "border-[#1769C2]/30 bg-[#EAF3FA] text-[#102D50] dark:border-brand-cyan/40 dark:bg-brand-cyan/15 dark:text-brand-cyan";
  } else if (
    s.includes("overdue") ||
    s.includes("revoked") ||
    s.includes("expired") ||
    s.includes("lost") ||
    s.includes("urgent") ||
    s.includes("internal")
  ) {
    tone =
      "border-amber-600/35 bg-amber-50 text-amber-900 dark:border-amber-400/35 dark:bg-amber-950/50 dark:text-amber-200";
  } else if (
    s.includes("progress") ||
    s.includes("pending") ||
    s.includes("review") ||
    s.includes("negotiation") ||
    s.includes("approval")
  ) {
    tone =
      "border-brand-blue/35 bg-brand-blue/10 text-brand-ink-blue";
  }

  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${tone}`}
    >
      {status}
    </span>
  );
}

export function AdminStatCard({
  label,
  value,
  hint,
  accent = false,
}: {
  label: string;
  value: string | number;
  hint: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-2">
      <div className="text-xs font-medium text-brand-slate">{label}</div>
      <div
        className={`font-editorial text-2xl sm:text-3xl font-medium ${
          accent ? "text-brand-blue" : "text-brand-navy"
        }`}
      >
        {value}
      </div>
      <div className="text-[11px] text-brand-slate">{hint}</div>
    </div>
  );
}

export function PendingBackendAction({
  label,
  actionDescription,
  variant = "secondary",
  icon,
}: {
  label: string;
  actionDescription: string;
  variant?: "primary" | "secondary";
  icon?: React.ReactNode;
}) {
  const [noticed, setNoticed] = useState(false);

  return (
    <div className="inline-flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={() => setNoticed((prev) => !prev)}
        className={
          variant === "primary"
            ? "dw-btn-primary px-3.5 py-2 text-xs"
            : "dw-btn-secondary px-3.5 py-2 text-xs"
        }
      >
        {icon}
        <span>{label}</span>
      </button>
      {noticed ? (
        <div
          role="status"
          className="rounded border border-brand-border bg-brand-ice px-2.5 py-1.5 text-[11px] text-brand-navy flex items-start gap-1.5 max-w-xs"
        >
          <Info className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" />
          <span>Backend integration pending: {actionDescription}</span>
        </div>
      ) : null}
    </div>
  );
}

export function InternalOnlyBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-amber-600/35 bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 text-[11px] font-medium text-amber-900 dark:text-amber-200">
      <Lock className="h-3 w-3" />
      <span>Internal Only</span>
    </span>
  );
}

export function EmptyStatePanel({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-dashed border-brand-border bg-brand-card p-8 text-center space-y-3">
      <AlertCircle className="h-6 w-6 text-brand-blue mx-auto" />
      <h3 className="font-editorial text-xl font-medium text-brand-navy">
        {title}
      </h3>
      <p className="text-sm text-brand-slate max-w-md mx-auto">{description}</p>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
