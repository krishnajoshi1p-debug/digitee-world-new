"use client";

import React, { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import {
  AdminStatCard,
  DemoModeBanner,
  PendingBackendAction,
} from "@/components/admin/AdminUi";
import { formatInr } from "@/lib/ecosystem-mock";

export default function AdminReportsPage() {
  const {
    clients,
    categories,
    projects,
    leads,
    followUps,
    deals,
    employees,
  } = useEcosystem();

  const [dateRange, setDateRange] = useState("Current Quarter (Demo)");
  const [catFilter, setCatFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All");

  const filteredClients = useMemo(() => {
    return clients.filter((c) => {
      const mCat = catFilter === "All" || c.category === catFilter;
      const mSvc =
        serviceFilter === "All" ||
        c.servicesProvided.some((s) =>
          s.toLowerCase().includes(serviceFilter.toLowerCase())
        );
      return mCat && mSvc;
    });
  }, [clients, catFilter, serviceFilter]);

  const completedProjects = projects.filter((p) => p.status === "Completed").length;
  const ongoingProjects = projects.filter(
    (p) =>
      p.status === "In progress" ||
      p.status === "Under review" ||
      p.status === "Client approval"
  ).length;
  const pendingProjects = projects.filter(
    (p) => p.status === "Planning" || p.status === "Not started"
  ).length;
  const completedFollowUps = followUps.filter(
    (f) => f.state === "Completed"
  ).length;
  const pipelineTotal = deals.reduce((s, d) => s + d.estimatedValueInr, 0);

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title={`Reports & Analytics Dashboard (${dateRange})`}
        detail="Displays illustrative statistics derived exclusively from current frontend demo/portfolio records. Never treat demo charts as live revenue or company performance reports."
      />

      {/* Filter Controls */}
      <div className="rounded-lg border border-brand-border bg-brand-card p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
        <select
          aria-label="Date range"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
        >
          <option>Current Quarter (Demo)</option>
          <option>Last 30 Days (Demo)</option>
          <option>FY 2026–27 (Demo)</option>
        </select>
        <select
          aria-label="Filter by industry category"
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
        >
          <option value="All">All Industries</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by service"
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
        >
          <option value="All">All Services</option>
          <option value="Google Business">Google Business Profile</option>
          <option value="Website">Website Development</option>
          <option value="Social Media">Social Media Marketing</option>
          <option value="Branding">Branding</option>
          <option value="Ads">Google / Meta / Shopping Ads</option>
        </select>
        <PendingBackendAction
          label="Export Analytics PDF"
          actionDescription="Scheduled report PDF export awaits Backend Analytics Engine."
          icon={<Download className="h-3.5 w-3.5" />}
        />
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminStatCard
          label="Filtered Clients"
          value={filteredClients.length}
          hint="Verified + Sample directory"
        />
        <AdminStatCard
          label="Completed / Ongoing / Pending"
          value={`${completedProjects} / ${ongoingProjects} / ${pendingProjects}`}
          hint="Project lifecycle spread"
        />
        <AdminStatCard
          label="Leads & Follow-ups Completed"
          value={`${leads.length} leads · ${completedFollowUps} done`}
          hint="CRM activity summary"
        />
        <AdminStatCard
          label="Sample Deal Pipeline"
          value={formatInr(pipelineTotal)}
          hint="Demo estimates only"
          accent
        />
      </div>

      {/* Charts (CSS Bar Visualizations) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Industry-Wise Client Distribution (Demo)
          </h2>
          <div className="space-y-3">
            {["Clinics", "Real Estate", "Furniture", "Education", "Retail", "Solar & EV"].map(
              (ind) => {
                const count = filteredClients.filter(
                  (c) => c.category === ind
                ).length;
                const pct = Math.min(100, count * 30 + (count > 0 ? 10 : 0));
                return (
                  <div key={ind} className="space-y-1 text-xs">
                    <div className="flex justify-between text-brand-navy">
                      <span>{ind}</span>
                      <span className="font-semibold">{count} client(s)</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-brand-ice overflow-hidden">
                      <div
                        className="h-full bg-brand-blue"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>

        <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Team Activity &amp; Workload (Demo)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-brand-border text-brand-slate">
                <tr>
                  <th className="py-2 font-semibold">Team Member</th>
                  <th className="py-2 font-semibold">Department</th>
                  <th className="py-2 font-semibold">Active Tasks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {employees.map((e) => (
                  <tr key={e.id}>
                    <td className="py-2.5 font-medium text-brand-navy">
                      {e.name}
                    </td>
                    <td className="py-2.5 text-brand-slate">{e.department}</td>
                    <td className="py-2.5 font-semibold text-brand-blue">
                      {e.activeTasksCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
