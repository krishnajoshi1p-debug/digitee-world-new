"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import {
  AdminStatCard,
  DemoModeBanner,
  StatusBadge,
} from "@/components/admin/AdminUi";
import { formatInr } from "@/lib/ecosystem-mock";

export default function AdminDashboardPage() {
  const {
    rolePreview,
    clients,
    projects,
    leads,
    followUps,
    proposals,
    deals,
    presentations,
  } = useEcosystem();

  const activeClients = clients.filter(
    (c) => c.projectStatus === "In progress" || c.projectStatus === "Client approval"
  ).length;
  const completedProjects = projects.filter(
    (p) => p.status === "Completed"
  ).length;
  const ongoingProjects = projects.filter(
    (p) =>
      p.status === "In progress" ||
      p.status === "Under review" ||
      p.status === "Client approval"
  ).length;
  const pendingProjects = projects.filter(
    (p) => p.status === "Planning" || p.status === "Not started" || p.status === "On hold"
  ).length;
  const newEnquiries = leads.filter((l) => l.status === "New Enquiry").length;
  const pendingFollowUps = followUps.filter(
    (f) => f.state === "Upcoming" || f.state === "Overdue"
  ).length;
  const demoPipelineValue = deals
    .filter((d) => d.stage !== "Lost")
    .reduce((acc, d) => acc + d.estimatedValueInr, 0);

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title={`Admin Dashboard · Active UI Role Preview: ${rolePreview}`}
        detail="All KPI figures below summarize local in-browser demo & verified-portfolio records—not live production analytics. Authentication and PostgreSQL/Supabase queries belong to the Backend Phase."
      />

      {/* Primary KPI Grid (All 12 Dashboard Widgets) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminStatCard
          label="Total Clients (Sample + Verified)"
          value={clients.length}
          hint="Excel Client Directory"
        />
        <AdminStatCard
          label="Active Clients"
          value={activeClients}
          hint="In progress / approval"
          accent
        />
        <AdminStatCard
          label="Total Projects"
          value={projects.length}
          hint="Tracked delivery modules"
        />
        <AdminStatCard
          label="Completed Projects"
          value={completedProjects}
          hint="Verified & demo deliverables"
        />
        <AdminStatCard
          label="Ongoing Projects"
          value={ongoingProjects}
          hint="Active execution sprint"
        />
        <AdminStatCard
          label="Pending / Planning Projects"
          value={pendingProjects}
          hint="Awaiting kickoff / assets"
        />
        <AdminStatCard
          label="Total CRM Leads"
          value={leads.length}
          hint={`${newEnquiries} New Enquiries`}
        />
        <AdminStatCard
          label="Pending Follow-ups"
          value={pendingFollowUps}
          hint="Upcoming & overdue actions"
          accent
        />
        <AdminStatCard
          label="Client Proposals"
          value={proposals.length}
          hint={`${presentations.length} Presentation Decks`}
        />
        <AdminStatCard
          label="Active CRM Deals"
          value={deals.length}
          hint="Qualified pipeline opportunities"
        />
        <AdminStatCard
          label="Demo Pipeline Revenue Estimate"
          value={formatInr(demoPipelineValue)}
          hint="Illustrative sample deals only"
          accent
        />
        <div className="rounded-lg border border-brand-border bg-brand-card p-5 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-brand-slate">
              Permission Boundary
            </span>
            <Lock className="h-3.5 w-3.5 text-brand-blue" />
          </div>
          <div className="text-sm font-medium text-brand-navy">
            UI Role Preview Only
          </div>
          <p className="text-[11px] text-brand-slate leading-relaxed">
            Server authorization pending Backend Phase.
          </p>
        </div>
      </div>

      {/* Quick Action Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: "Open Client Database",
            desc: "Excel-style table, 15 industry categories & filters",
            href: "/admin/clients",
          },
          {
            title: "Launch PPT Builder",
            desc: "12-step proposal & pitch deck generator",
            href: "/admin/presentations",
          },
          {
            title: "Create ₹ Quotation",
            desc: "Line items, GST config & payment terms",
            href: "/admin/quotations",
          },
          {
            title: "Client & Share Portals",
            desc: "Inspect external client-facing UI views",
            href: "/portal",
          },
        ].map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group rounded-lg border border-brand-border bg-brand-card p-5 space-y-2 hover:border-brand-blue transition-colors"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-lg font-medium text-brand-navy group-hover:text-brand-ink-blue">
                {card.title}
              </h2>
              <ArrowRight className="h-4 w-4 text-brand-blue transition-transform group-hover:translate-x-1" />
            </div>
            <p className="text-xs text-brand-slate leading-relaxed">
              {card.desc}
            </p>
          </Link>
        ))}
      </div>

      {/* Recent Clients & Active Tasks Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-lg border border-brand-border bg-brand-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              Recent Client Directory Activity (Demo)
            </h2>
            <Link
              href="/admin/clients"
              className="text-xs font-medium text-brand-ink-blue hover:underline"
            >
              View All Clients →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-brand-border text-brand-slate">
                  <th className="py-2.5 pr-4 font-semibold">Business</th>
                  <th className="py-2.5 pr-4 font-semibold">Category</th>
                  <th className="py-2.5 pr-4 font-semibold">Location</th>
                  <th className="py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {clients.slice(0, 5).map((client) => (
                  <tr key={client.id}>
                    <td className="py-2.5 pr-4 font-medium text-brand-navy">
                      <Link
                        href={`/admin/clients/${client.id}`}
                        className="hover:text-brand-ink-blue hover:underline"
                      >
                        {client.businessName}
                      </Link>
                    </td>
                    <td className="py-2.5 pr-4 text-brand-slate">
                      {client.category}
                    </td>
                    <td className="py-2.5 pr-4 text-brand-slate">
                      {client.location}
                    </td>
                    <td className="py-2.5">
                      <StatusBadge status={client.projectStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-brand-border bg-brand-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              CRM Follow-up Queue (Demo)
            </h2>
            <Link
              href="/admin/follow-ups"
              className="text-xs font-medium text-brand-ink-blue hover:underline"
            >
              Manage Follow-ups →
            </Link>
          </div>
          <div className="space-y-3">
            {followUps.map((fu) => (
              <div
                key={fu.id}
                className="rounded border border-brand-border bg-brand-ice p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-brand-navy">
                    {fu.clientOrLead}
                  </span>
                  <StatusBadge status={fu.state} />
                </div>
                <p className="text-xs text-brand-slate">{fu.notes}</p>
                <div className="text-[11px] text-brand-slate">
                  Owner: {fu.owner} · Due: {fu.dueDate} ({fu.channel})
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
