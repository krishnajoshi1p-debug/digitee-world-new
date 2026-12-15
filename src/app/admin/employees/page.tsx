"use client";

import React, { useState } from "react";
import { Plus, Shield } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import type { AdminRoleName, EmployeeRecord } from "@/lib/ecosystem-types";

const ROLE_DESCRIPTIONS: Record<string, string> = {
  "Super Admin": "Full access across CRM, pricing approvals, presentations, vault & settings.",
  "Sales Manager": "Leads, deals, quotations, and client proposal approvals.",
  "Sales Executive": "Assigned leads, follow-ups, and discovery meetings.",
  "Content Manager": "Social calendars, creative deliverables, and portfolio assets.",
  "Project Manager": "Project lifecycle, task boards, and client progress milestones.",
  Client: "Isolated Client Portal (/portal) showing only own business, proposals, and progress.",
};

export default function AdminEmployeesPage() {
  const { employees, addEmployee } = useEcosystem();
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] =
    useState<EmployeeRecord["department"]>("Content & Social");
  const [role, setRole] = useState<AdminRoleName>("Content Manager");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !designation.trim()) return;
    addEmployee({
      name: `${name.trim()} (Demo)`,
      designation: designation.trim(),
      department,
      role,
      email: "member-demo@example.invalid",
      attendanceToday: "Present",
      activeTasksCount: 0,
    });
    setName("");
    setDesignation("");
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Employee Directory & Role Access Matrix (Security Notice)"
        detail="Frontend role previews never enforce security. Real authentication, RBAC permissions, and session tokens belong strictly to the Backend Integration Phase."
      />

      {/* Role Concept Matrix */}
      <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-4">
        <div className="flex items-center gap-2 text-brand-blue">
          <Shield className="h-4 w-4" />
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Permission-Aware Role Concepts (UI Architecture)
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(ROLE_DESCRIPTIONS).map(([r, desc]) => (
            <div
              key={r}
              className="rounded border border-brand-border bg-brand-ice p-3.5 space-y-1 text-xs"
            >
              <div className="font-semibold text-brand-navy">{r}</div>
              <p className="text-brand-slate leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-lg border border-brand-border bg-brand-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[640px]">
              <thead className="bg-brand-ice border-b border-brand-border text-brand-navy">
                <tr>
                  <th className="px-4 py-3 font-semibold">Employee</th>
                  <th className="px-4 py-3 font-semibold">Department</th>
                  <th className="px-4 py-3 font-semibold">Role Concept</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {employees.map((emp) => (
                  <tr key={emp.id}>
                    <td className="px-4 py-3">
                      <div className="font-medium text-brand-navy">{emp.name}</div>
                      <div className="text-[11px] text-brand-slate">
                        {emp.designation}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-brand-slate">{emp.department}</td>
                    <td className="px-4 py-3 text-brand-navy font-medium">
                      {emp.role}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        status={emp.isRealTeamMember ? "Verified Leader" : "Demo Slot"}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 rounded-lg border border-brand-border bg-brand-card p-5 space-y-4"
        >
          <div className="flex items-center gap-2 text-brand-blue">
            <Plus className="h-4 w-4" />
            <h2 className="font-editorial text-lg font-medium text-brand-navy">
              Add Team Profile (Demo)
            </h2>
          </div>
          <input
            type="text"
            required
            placeholder="Member Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <input
            type="text"
            required
            placeholder="Designation *"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <select
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value as EmployeeRecord["department"])
            }
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          >
            <option value="Leadership">Leadership</option>
            <option value="Sales & Growth">Sales &amp; Growth</option>
            <option value="Web & Tech">Web &amp; Tech</option>
            <option value="Content & Social">Content &amp; Social</option>
            <option value="Local SEO & Ads">Local SEO &amp; Ads</option>
          </select>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as AdminRoleName)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          >
            <option value="Super Admin">Super Admin</option>
            <option value="Sales Manager">Sales Manager</option>
            <option value="Sales Executive">Sales Executive</option>
            <option value="Content Manager">Content Manager</option>
            <option value="Project Manager">Project Manager</option>
          </select>
          <button type="submit" className="dw-btn-primary w-full py-2 text-xs">
            Add to Directory (UI State)
          </button>
        </form>
      </div>
    </div>
  );
}
