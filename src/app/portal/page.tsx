"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  MessageSquare,
  Settings,
  Shield,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggleButton } from "@/components/ThemeToggleButton";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { formatInr } from "@/lib/ecosystem-mock";

type PortalSection =
  | "Overview"
  | "My Business"
  | "My Services"
  | "My Proposals"
  | "My Quotations"
  | "My Projects"
  | "Project Progress"
  | "Documents"
  | "Support Requests"
  | "Communication"
  | "Profile Settings";

type ClientSampleState = "new" | "active" | "completed";

const PORTAL_MENU: {
  id: PortalSection;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "Overview", icon: LayoutDashboard },
  { id: "My Business", icon: Building2 },
  { id: "My Services", icon: Layers },
  { id: "My Proposals", icon: FileText },
  { id: "My Quotations", icon: FileSpreadsheet },
  { id: "My Projects", icon: Briefcase },
  { id: "Project Progress", icon: CheckCircle2 },
  { id: "Documents", icon: FolderOpen },
  { id: "Support Requests", icon: LifeBuoy },
  { id: "Communication", icon: MessageSquare },
  { id: "Profile Settings", icon: Settings },
];

export default function ClientPortalPage() {
  const { clients, projects, proposals, quotations, documents } =
    useEcosystem();
  const [section, setSection] = useState<PortalSection>("Overview");
  const [sampleState, setSampleState] = useState<ClientSampleState>("active");
  const [supportSubject, setSupportSubject] = useState("");
  const [supportMessage, setSupportMessage] = useState("");
  const [supportTickets, setSupportTickets] = useState<
    { id: string; subject: string; detail: string; status: string }[]
  >([
    {
      id: "sup-1",
      subject: "Update clinic evening consultation hours banner (Demo)",
      detail: "Shift closing time from 7:30 PM to 8:00 PM on homepage & GMB.",
      status: "In Queue (Demo UI)",
    },
  ]);

  // Strict single-client isolation per selected sample persona
  const activeClient =
    sampleState === "completed"
      ? clients[0]
      : sampleState === "new"
        ? clients[5]
        : clients[3];

  const myProjects = projects.filter((p) => p.clientId === activeClient.id);
  const myProposals = proposals.filter((p) => p.clientId === activeClient.id);
  const myQuotations = quotations.filter((q) => q.clientId === activeClient.id);
  const sharedDocs = documents.filter((d) => d.accessLabel !== "Internal Only");

  const submitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportSubject.trim()) return;
    setSupportTickets((prev) => [
      {
        id: `sup-${Date.now()}`,
        subject: supportSubject.trim(),
        detail:
          supportMessage.trim() || "Logged in Client Portal demo session.",
        status: "Demo Draft (Backend Sync Pending)",
      },
      ...prev,
    ]);
    setSupportSubject("");
    setSupportMessage("");
  };

  return (
    <div className="min-h-screen bg-brand-ice text-brand-navy flex flex-col">
      {/* Top Client Header */}
      <header className="sticky top-0 z-30 bg-brand-white border-b border-brand-border px-4 sm:px-6 lg:px-8 py-3">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <BrandLogo />
            <span className="hidden sm:inline text-xs font-semibold text-brand-blue">
              Client Workspace Portal
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Demo Client Lifecycle State Switcher */}
            <div className="flex items-center gap-1.5 rounded border border-brand-border bg-brand-ice px-2.5 py-1 text-xs">
              <span className="text-brand-slate">Demo View:</span>
              <select
                aria-label="Select client demo state"
                value={sampleState}
                onChange={(e) =>
                  setSampleState(e.target.value as ClientSampleState)
                }
                className="bg-transparent font-medium text-brand-navy focus:outline-none cursor-pointer"
              >
                <option value="new" className="bg-brand-white text-brand-navy">
                  New Client
                </option>
                <option value="active" className="bg-brand-white text-brand-navy">
                  Active Client
                </option>
                <option
                  value="completed"
                  className="bg-brand-white text-brand-navy"
                >
                  Completed Project Client
                </option>
              </select>
            </div>
            <Link
              href="/presentations"
              className="dw-btn-secondary px-3 py-1.5 text-xs"
            >
              Presentations
            </Link>
            <Link
              href="/"
              className="text-xs font-medium text-brand-navy hover:text-brand-ink-blue"
            >
              Website Home
            </Link>
            <ThemeToggleButton />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-start">
        {/* Distinct Client Navigation */}
        <aside className="lg:col-span-3 rounded-lg border border-brand-border bg-brand-card p-3 space-y-1">
          <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-brand-slate">
            {activeClient.businessName}
          </div>
          {PORTAL_MENU.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`w-full flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-left transition-colors cursor-pointer ${
                  active
                    ? "bg-brand-blue text-white"
                    : "text-brand-navy hover:bg-brand-ice"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.id}</span>
              </button>
            );
          })}
        </aside>

        {/* Client Main Content */}
        <main className="lg:col-span-9 space-y-6">
          <DemoModeBanner
            title={`Client Portal · Isolated Single-Client Demo (${sampleState.toUpperCase()} STATE)`}
            detail="Only this client's shared records, milestones, approved quotations, and client-safe documents appear here. Internal notes & other clients remain strictly hidden; live login auth awaits Backend Phase."
          />

          {section === "Overview" ? (
            <div className="space-y-6">
              <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h1 className="font-editorial text-2xl sm:text-3xl font-medium text-brand-navy">
                    Welcome, {activeClient.businessName}
                  </h1>
                  <StatusBadge status={activeClient.projectStatus} />
                </div>
                <p className="text-sm text-brand-slate">
                  Industry: {activeClient.category} · Location:{" "}
                  {activeClient.location} · Coordinator: DIGITEE WORLD Kota &amp;
                  Indore Team
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-1">
                  <div className="text-xs text-brand-slate">Active Services</div>
                  <div className="font-editorial text-2xl font-medium text-brand-navy">
                    {activeClient.servicesProvided.length}
                  </div>
                </div>
                <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-1">
                  <div className="text-xs text-brand-slate">
                    Completed Milestones
                  </div>
                  <div className="font-editorial text-2xl font-medium text-brand-blue">
                    {activeClient.workCompleted.length}
                  </div>
                </div>
                <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-1">
                  <div className="text-xs text-brand-slate">
                    Pending Actions
                  </div>
                  <div className="font-editorial text-2xl font-medium text-brand-navy">
                    {activeClient.workPending.length}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {section === "My Business" ? (
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                My Business Profile
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xs text-brand-slate">Business Name</div>
                  <div className="font-medium text-brand-navy">
                    {activeClient.businessName}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-brand-slate">Category</div>
                  <div className="font-medium text-brand-navy">
                    {activeClient.category}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-brand-slate">Contact Person</div>
                  <div className="font-medium text-brand-navy">
                    {activeClient.contactPerson}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-brand-slate">City / Region</div>
                  <div className="font-medium text-brand-navy">
                    {activeClient.location}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {section === "My Services" ? (
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Subscribed &amp; Scoped Services
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeClient.servicesProvided.map((svc) => (
                  <div
                    key={svc}
                    className="rounded border border-brand-border bg-brand-ice p-4 text-sm font-medium text-brand-navy"
                  >
                    {svc}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {section === "My Proposals" ? (
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                My Proposals
              </h2>
              {myProposals.length === 0 ? (
                <p className="text-sm text-brand-slate">
                  No proposals shared for this sample client state yet.
                </p>
              ) : (
                myProposals.map((p) => (
                  <div
                    key={p.id}
                    className="rounded border border-brand-border bg-brand-ice p-4 space-y-2"
                  >
                    <div className="flex justify-between">
                      <span className="font-medium text-brand-navy">
                        {p.title}
                      </span>
                      <StatusBadge status={p.status} />
                    </div>
                    <p className="text-xs text-brand-slate">{p.summary}</p>
                  </div>
                ))
              )}
            </div>
          ) : null}

          {section === "My Quotations" ? (
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                My Quotations (Client-Facing View)
              </h2>
              {myQuotations.length === 0 ? (
                <p className="text-sm text-brand-slate">
                  Quotation will appear once shared by your DIGITEE WORLD coordinator.
                </p>
              ) : (
                myQuotations.map((q) => (
                  <div
                    key={q.id}
                    className="rounded border border-brand-border bg-brand-ice p-4 space-y-3 text-xs"
                  >
                    <div className="flex justify-between">
                      <span className="font-semibold text-brand-navy">
                        {q.quoteNumber}
                      </span>
                      <StatusBadge status={q.status} />
                    </div>
                    {q.items.map((it) => (
                      <div key={it.id} className="flex justify-between">
                        <span>{it.serviceName}</span>
                        <span>{formatInr(it.quantity * it.unitPriceInr)}</span>
                      </div>
                    ))}
                    <div className="border-t border-brand-border pt-2 text-brand-slate">
                      {q.paymentTerms}
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : null}

          {section === "My Projects" || section === "Project Progress" ? (
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-5">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                {section}
              </h2>
              {myProjects.map((prj) => (
                <div
                  key={prj.id}
                  className="rounded border border-brand-border bg-brand-ice p-4 space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-brand-navy">{prj.name}</span>
                    <StatusBadge status={prj.status} />
                  </div>
                  <div className="h-2 rounded-full bg-brand-white overflow-hidden">
                    <div
                      className="h-full bg-brand-blue"
                      style={{ width: `${prj.progressPercent}%` }}
                    />
                  </div>
                  <div className="text-xs text-brand-slate">
                    Progress: {prj.progressPercent}% · Target: {prj.targetDate}
                  </div>
                </div>
              ))}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase text-brand-blue mb-2">
                    Delivered / Completed
                  </h3>
                  <ul className="space-y-1.5 text-xs text-brand-navy">
                    {activeClient.workCompleted.map((w) => (
                      <li key={w}>✓ {w}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase text-brand-slate mb-2">
                    Upcoming / Pending
                  </h3>
                  <ul className="space-y-1.5 text-xs text-brand-slate">
                    {activeClient.workPending.map((w) => (
                      <li key={w}>• {w}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : null}

          {section === "Documents" ? (
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                  Shared Documents
                </h2>
                <span className="inline-flex items-center gap-1 text-xs text-brand-slate">
                  <Shield className="h-3.5 w-3.5 text-brand-blue" />
                  <span>Internal-only docs hidden</span>
                </span>
              </div>
              <div className="space-y-2.5">
                {sharedDocs.map((d) => (
                  <div
                    key={d.id}
                    className="rounded border border-brand-border bg-brand-ice p-3.5 flex flex-wrap justify-between items-center gap-2 text-xs"
                  >
                    <div>
                      <div className="font-medium text-brand-navy">{d.title}</div>
                      <div className="text-brand-slate">
                        {d.category} · {d.version}
                      </div>
                    </div>
                    <StatusBadge status={d.accessLabel} />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {section === "Support Requests" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <form
                onSubmit={submitTicket}
                className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3"
              >
                <h2 className="font-editorial text-xl font-medium text-brand-navy">
                  Raise Support Request (Demo UI)
                </h2>
                <input
                  type="text"
                  required
                  placeholder="Request Subject *"
                  value={supportSubject}
                  onChange={(e) => setSupportSubject(e.target.value)}
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                />
                <textarea
                  rows={3}
                  placeholder="Describe edit or support needed..."
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
                />
                <button type="submit" className="dw-btn-primary px-4 py-2 text-xs">
                  Submit to Demo Queue
                </button>
              </form>

              <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3">
                <h3 className="font-editorial text-lg font-medium text-brand-navy">
                  Ticket History ({supportTickets.length})
                </h3>
                {supportTickets.map((t) => (
                  <div
                    key={t.id}
                    className="rounded border border-brand-border bg-brand-ice p-3 text-xs space-y-1"
                  >
                    <div className="font-medium text-brand-navy">{t.subject}</div>
                    <p className="text-brand-slate">{t.detail}</p>
                    <StatusBadge status={t.status} />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {section === "Communication" ? (
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Direct Team Communication
              </h2>
              <p className="text-sm text-brand-slate">
                Reach your Kota &amp; Indore account desk during working hours (
                {SITE_CONFIG.workingHours}).
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(`Hi Digitee World, Client Portal enquiry from ${activeClient.businessName}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dw-btn-primary px-4 py-2 text-xs"
                >
                  WhatsApp Desk: {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="dw-btn-secondary px-4 py-2 text-xs"
                >
                  Email: {SITE_CONFIG.email}
                </a>
              </div>
            </div>
          ) : null}

          {section === "Profile Settings" ? (
            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Portal Preferences
              </h2>
              <p className="text-xs text-brand-slate">
                Password updates, team invite management, and invoice billing
                updates will unlock during the Backend Integration Phase.
              </p>
              <div className="flex items-center gap-3 text-xs">
                <span>Display Theme:</span>
                <ThemeToggleButton />
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
