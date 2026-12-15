"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import type { ProjectStatus } from "@/lib/ecosystem-types";

const PROJECT_STATUSES: ProjectStatus[] = [
  "Not started",
  "Planning",
  "In progress",
  "Under review",
  "Client approval",
  "Completed",
  "On hold",
];

export default function AdminProjectsPage() {
  const { projects, updateProjectStatus } = useEcosystem();
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = projects.filter(
    (p) => statusFilter === "All" || p.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Projects Delivery Tracker (All 7 Lifecycle Statuses)"
        detail="Track progress from Not started and Planning through Under review, Client approval, Completed, or On hold."
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStatusFilter("All")}
          className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
            statusFilter === "All"
              ? "bg-brand-blue text-white"
              : "border border-brand-border bg-brand-card text-brand-navy"
          }`}
        >
          All ({projects.length})
        </button>
        {PROJECT_STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatusFilter(s)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
              statusFilter === s
                ? "bg-brand-blue text-white"
                : "border border-brand-border bg-brand-card text-brand-navy"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((prj) => (
          <div
            key={prj.id}
            className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-brand-blue">
                  {prj.serviceLine}
                </div>
                <h2 className="font-editorial text-xl font-medium text-brand-navy">
                  {prj.name}
                </h2>
                <Link
                  href={`/admin/clients/${prj.clientId}`}
                  className="text-xs text-brand-slate hover:text-brand-ink-blue hover:underline"
                >
                  Client: {prj.clientName}
                </Link>
              </div>
              <StatusBadge status={prj.status} />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-brand-navy">
                <span>Completion Progress</span>
                <span className="font-semibold">{prj.progressPercent}%</span>
              </div>
              <div className="h-2 rounded-full bg-brand-ice overflow-hidden">
                <div
                  className="h-full bg-brand-blue transition-all duration-300"
                  style={{ width: `${prj.progressPercent}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-2 border-t border-brand-border">
              <span className="text-brand-slate">
                Owner: {prj.leadOwner} · Target: {prj.targetDate}
              </span>
              <select
                aria-label={`Change status for ${prj.name}`}
                value={prj.status}
                onChange={(e) =>
                  updateProjectStatus(prj.id, e.target.value as ProjectStatus)
                }
                className="rounded border border-brand-border bg-brand-white px-2.5 py-1 text-xs text-brand-navy"
              >
                {PROJECT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
