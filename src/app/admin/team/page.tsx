"use client";

import React from "react";
import Link from "next/link";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import {
  AdminStatCard,
  DemoModeBanner,
  StatusBadge,
} from "@/components/admin/AdminUi";

const DEPARTMENTS = [
  "Leadership",
  "Local SEO & Ads",
  "Web & Tech",
  "Content & Social",
  "Sales & Growth",
] as const;

export default function AdminTeamOverviewPage() {
  const { employees, tasks } = useEcosystem();

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Team Overview & Department Activity (Leadership Verified + Sample Roles)"
        detail="Verified DIGITEE WORLD leaders are shown alongside sample functional desks. Attendance and task-load tracking require Backend Phase for live logging."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AdminStatCard
          label="Team Members Listed"
          value={employees.length}
          hint="3 verified leaders + demo desks"
        />
        <AdminStatCard
          label="Present / Active Today"
          value={employees.filter((e) => e.attendanceToday !== "Leave").length}
          hint="Demo attendance state"
          accent
        />
        <AdminStatCard
          label="Active Assigned Tasks"
          value={tasks.filter((t) => t.status !== "Completed").length}
          hint="Across ongoing projects"
        />
        <AdminStatCard
          label="Open Team Slots on /about"
          value="04–06"
          hint="Awaiting owner team photos"
        />
      </div>

      {/* Department Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {DEPARTMENTS.map((dept) => {
          const members = employees.filter((e) => e.department === dept);
          return (
            <div
              key={dept}
              className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-2.5"
            >
              <div className="text-xs font-semibold text-brand-blue">
                Department
              </div>
              <h2 className="font-editorial text-xl font-medium text-brand-navy">
                {dept}
              </h2>
              <div className="text-xs text-brand-slate">
                {members.length} assigned member(s)
              </div>
              <ul className="space-y-1 text-xs text-brand-navy pt-1">
                {members.length === 0 ? (
                  <li className="text-brand-slate">No members mapped yet.</li>
                ) : (
                  members.map((m) => (
                    <li key={m.id}>
                      • {m.name} ({m.designation})
                    </li>
                  ))
                )}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Attendance & Workload Snapshot */}
      <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Daily Attendance &amp; Activity Snapshot (Demo UI)
          </h2>
          <Link
            href="/admin/employees"
            className="text-xs font-medium text-brand-ink-blue hover:underline"
          >
            Manage Roles &amp; Directory →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {employees.map((emp) => (
            <div
              key={emp.id}
              className="rounded border border-brand-border bg-brand-ice p-4 space-y-1.5 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-brand-navy">
                  {emp.name}
                </span>
                <StatusBadge status={emp.attendanceToday} />
              </div>
              <div className="text-brand-slate">{emp.designation}</div>
              <div className="text-[11px] text-brand-navy">
                Role Concept: {emp.role} · Active Tasks: {emp.activeTasksCount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
