"use client";

import React, { useState } from "react";
import { Plus, Search } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import type { LeadRecord, LeadStatus } from "@/lib/ecosystem-types";

const LEAD_STATUSES: LeadStatus[] = [
  "New Enquiry",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "Negotiation",
  "Converted",
  "Closed",
];

export default function AdminLeadsPage() {
  const { leads, categories, employees, addLead, updateLeadStatus } =
    useEcosystem();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedLead, setSelectedLead] = useState<LeadRecord | null>(
    leads[0] || null
  );
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState(categories[0]?.name || "Real Estate");
  const [source, setSource] = useState("Website Enquiry (/contact)");
  const [service, setService] = useState("Professional Website");
  const [budgetLabel, setBudgetLabel] = useState("To Be Scoped");

  const filtered = leads.filter((l) => {
    const q = search.toLowerCase().trim();
    const matchesQ =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.businessName.toLowerCase().includes(q) ||
      l.category.toLowerCase().includes(q);
    const matchesStatus =
      statusFilter === "All" || l.status === statusFilter;
    return matchesQ && matchesStatus;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !businessName.trim()) return;
    addLead({
      name: `${name.trim()} (Demo)`,
      businessName: `Sample ${businessName.trim()}`,
      category,
      source,
      interestedServices: [service],
      budgetLabel,
      assignedEmployee: employees[0]?.name || "Chanchal Singh",
      status: "New Enquiry",
      phone: "+91 90000 33000",
    });
    setName("");
    setBusinessName("");
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="CRM Leads Pipeline (Demo Records)"
        detail="Track enquiry sources, interested services, assigned team leads, and stage transitions. Server-side lead routing belongs to the Backend Phase."
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[260px]">
          <div className="relative flex-1 max-w-sm">
            <Search className="h-4 w-4 text-brand-slate absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search lead name, business, or category..."
              aria-label="Search leads"
              className="w-full rounded border border-brand-border bg-brand-card pl-9 pr-3 py-2 text-xs text-brand-navy"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter leads by status"
            className="rounded border border-brand-border bg-brand-card px-3 py-2 text-xs text-brand-navy"
          >
            <option value="All">All Lead Stages</option>
            {LEAD_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="dw-btn-primary px-4 py-2 text-xs"
        >
          <Plus className="h-4 w-4" />
          <span>{showForm ? "Close Form" : "Add Sample Lead"}</span>
        </button>
      </div>

      {showForm ? (
        <form
          onSubmit={handleCreate}
          className="rounded-lg border border-brand-border bg-brand-card p-5 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <input
            type="text"
            required
            placeholder="Contact Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <input
            type="text"
            required
            placeholder="Business Name *"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Lead Source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <input
            type="text"
            placeholder="Primary Interested Service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <input
            type="text"
            placeholder="Budget / Scope Label"
            value={budgetLabel}
            onChange={(e) => setBudgetLabel(e.target.value)}
            className="rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <div className="sm:col-span-3 flex justify-end gap-2">
            <button type="submit" className="dw-btn-primary px-4 py-2 text-xs">
              Save Lead (Demo UI State)
            </button>
          </div>
        </form>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-lg border border-brand-border bg-brand-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead className="bg-brand-ice border-b border-brand-border text-brand-navy">
                <tr>
                  <th className="px-4 py-3 font-semibold">Lead &amp; Business</th>
                  <th className="px-4 py-3 font-semibold">Source &amp; Category</th>
                  <th className="px-4 py-3 font-semibold">Assigned To</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {filtered.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className={`cursor-pointer transition-colors ${
                      selectedLead?.id === lead.id
                        ? "bg-brand-ice/80"
                        : "hover:bg-brand-ice/40"
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium text-brand-navy">{lead.name}</div>
                      <div className="text-brand-slate">{lead.businessName}</div>
                    </td>
                    <td className="px-4 py-3 text-brand-slate">
                      <div>{lead.category}</div>
                      <div className="text-[11px]">{lead.source}</div>
                    </td>
                    <td className="px-4 py-3 text-brand-navy">
                      {lead.assignedEmployee}
                    </td>
                    <td className="px-4 py-3 space-y-1.5">
                      <StatusBadge status={lead.status} />
                      <select
                        aria-label={`Change stage for ${lead.businessName}`}
                        value={lead.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          updateLeadStatus(lead.id, e.target.value as LeadStatus)
                        }
                        className="block rounded border border-brand-border bg-brand-white px-2 py-1 text-[11px] text-brand-navy"
                      >
                        {LEAD_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lead Detail Drawer */}
        <div className="lg:col-span-4 rounded-lg border border-brand-border bg-brand-card p-5 space-y-4">
          {selectedLead ? (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-brand-blue">
                  Lead Detail
                </span>
                <StatusBadge status={selectedLead.status} />
              </div>
              <div>
                <h2 className="font-editorial text-xl font-medium text-brand-navy">
                  {selectedLead.businessName}
                </h2>
                <p className="text-xs text-brand-slate mt-0.5">
                  Contact: {selectedLead.name} · {selectedLead.phone}
                </p>
              </div>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-semibold text-brand-navy">Category: </span>
                  <span className="text-brand-slate">{selectedLead.category}</span>
                </div>
                <div>
                  <span className="font-semibold text-brand-navy">Source: </span>
                  <span className="text-brand-slate">{selectedLead.source}</span>
                </div>
                <div>
                  <span className="font-semibold text-brand-navy">Budget Scope: </span>
                  <span className="text-brand-slate">{selectedLead.budgetLabel}</span>
                </div>
                <div>
                  <span className="font-semibold text-brand-navy">Interested In:</span>
                  <ul className="mt-1 space-y-1 text-brand-slate">
                    {selectedLead.interestedServices.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          ) : (
            <p className="text-xs text-brand-slate">
              Select a lead row to inspect full details.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
