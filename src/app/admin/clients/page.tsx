"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Plus,
  Search,
  Upload,
} from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import {
  DemoModeBanner,
  EmptyStatePanel,
  PendingBackendAction,
  StatusBadge,
} from "@/components/admin/AdminUi";
import type { ClientRecord, ProjectStatus } from "@/lib/ecosystem-types";

const STATUS_OPTIONS: ProjectStatus[] = [
  "Not started",
  "Planning",
  "In progress",
  "Under review",
  "Client approval",
  "Completed",
  "On hold",
];

type SortField = "businessName" | "category" | "projectStatus" | "startDate";

export default function AdminClientsPage() {
  const { clients, categories, addClient, updateClient } = useEcosystem();
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortField, setSortField] = useState<SortField>("businessName");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [showAddForm, setShowAddForm] = useState(false);
  const [newBusiness, setNewBusiness] = useState("");
  const [newContact, setNewContact] = useState("");
  const [newCategory, setNewCategory] = useState(categories[0]?.name || "Real Estate");
  const [newLocation, setNewLocation] = useState("Kota, Rajasthan");
  const [newService, setNewService] = useState("Google Business Profile Promotion");
  const [newStatus, setNewStatus] = useState<ProjectStatus>("Planning");
  const [csvMessage, setCsvMessage] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const list = clients.filter((c) => {
      const matchesQ =
        !q ||
        c.businessName.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.servicesProvided.some((s) => s.toLowerCase().includes(q));
      const matchesCat =
        categoryFilter === "All" || c.category === categoryFilter;
      const matchesStatus =
        statusFilter === "All" || c.projectStatus === statusFilter;
      return matchesQ && matchesCat && matchesStatus;
    });

    return [...list].sort((a, b) => {
      const av = String(a[sortField]).toLowerCase();
      const bv = String(b[sortField]).toLowerCase();
      return sortAsc ? av.localeCompare(bv) : bv.localeCompare(av);
    });
  }, [clients, search, categoryFilter, statusFilter, sortField, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((v) => !v);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBusiness.trim()) return;
    addClient({
      businessName: `${newBusiness.trim()} (Demo)`,
      contactPerson: newContact.trim() || "Owner Desk (Demo)",
      phone: "+91 90000 00000 (Demo)",
      email: "demo-client@example.invalid",
      category: newCategory,
      location: newLocation.trim() || "Kota, Rajasthan",
      servicesProvided: [newService],
      projectStatus: newStatus,
      startDate: new Date().toISOString().slice(0, 10),
      completionDate: "Pending",
      portfolioLink: "/portfolio",
      internalNotes: "INTERNAL ONLY: Demo entry created in browser state.",
    });
    setNewBusiness("");
    setNewContact("");
    setShowAddForm(false);
    setPage(1);
  };

  const handleDemoCsvPreview = () => {
    const header =
      "Business Name,Category,Location,Services,Status,Start Date,Record Type";
    const rows = filtered.map(
      (c: ClientRecord) =>
        `"${c.businessName}","${c.category}","${c.location}","${c.servicesProvided.join("; ")}","${c.projectStatus}","${c.startDate}","${c.isDemo ? "Demo Sample Record" : "Portfolio Reference"}"`
    );
    const blob = new Blob([[header, ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "digitee-world-demo-clients-sample.csv";
    a.click();
    URL.revokeObjectURL(url);
    setCsvMessage(
      `Generated sample CSV of ${filtered.length} frontend demo/portfolio records (not live production DB data).`
    );
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Client Database (Excel-Style Directory · Sample + Verified Portfolio Records)"
        detail="Search, filter, sort columns, paginate, or add/edit demo records in temporary browser state. Real multi-sheet Excel import and PDF export require Backend Integration Phase."
      />

      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="dw-btn-primary px-4 py-2 text-xs"
          >
            <Plus className="h-4 w-4" />
            <span>{showAddForm ? "Close New Client Form" : "Add Sample Client"}</span>
          </button>
          <Link
            href="/admin/clients/categories"
            className="dw-btn-secondary px-4 py-2 text-xs"
          >
            <span>Manage 15+ Categories</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-start gap-2">
          <PendingBackendAction
            label="Import Excel"
            actionDescription="Excel (.xlsx) server parsing & bulk validation queued for Backend Phase."
            icon={<Upload className="h-3.5 w-3.5" />}
          />
          <PendingBackendAction
            label="Export Excel"
            actionDescription="Formatted .xlsx workbook generation awaits Backend service."
            icon={<FileSpreadsheet className="h-3.5 w-3.5" />}
          />
          <button
            type="button"
            onClick={handleDemoCsvPreview}
            className="dw-btn-secondary px-3.5 py-2 text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export Demo CSV</span>
          </button>
          <PendingBackendAction
            label="Download PDF"
            actionDescription="PDF client directory report awaits Backend PDF worker."
            icon={<Download className="h-3.5 w-3.5" />}
          />
        </div>
      </div>

      {csvMessage ? (
        <div
          role="status"
          className="rounded border border-brand-border bg-brand-card px-4 py-2.5 text-xs text-brand-navy"
        >
          {csvMessage}
        </div>
      ) : null}

      {/* Add Sample Client Drawer */}
      {showAddForm ? (
        <form
          onSubmit={handleAddClient}
          className="rounded-lg border border-brand-border bg-brand-card p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Business Name *
            </label>
            <input
              type="text"
              required
              value={newBusiness}
              onChange={(e) => setNewBusiness(e.target.value)}
              placeholder="e.g. Kota Ceramic House"
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Contact Person
            </label>
            <input
              type="text"
              value={newContact}
              onChange={(e) => setNewContact(e.target.value)}
              placeholder="e.g. Rajesh Gupta"
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Industry Category
            </label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Location
            </label>
            <input
              type="text"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Primary Service
            </label>
            <input
              type="text"
              value={newService}
              onChange={(e) => setNewService(e.target.value)}
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Project Status
            </label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as ProjectStatus)}
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            >
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="dw-btn-secondary px-4 py-2 text-xs"
            >
              Cancel
            </button>
            <button type="submit" className="dw-btn-primary px-5 py-2 text-xs">
              Save to Temporary UI State
            </button>
          </div>
        </form>
      ) : null}

      {/* Search & Filters */}
      <div className="rounded-lg border border-brand-border bg-brand-card p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-5 relative">
          <Search className="h-4 w-4 text-brand-slate absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search business name, city, or service..."
            aria-label="Search client records"
            className="w-full rounded border border-brand-border bg-brand-white pl-9 pr-3 py-2 text-xs text-brand-navy"
          />
        </div>
        <div className="md:col-span-4">
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by category"
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          >
            <option value="All">All Industry Categories ({categories.length})</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by project status"
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          >
            <option value="All">All Project Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Excel-Style Spreadsheet Table */}
      {paginated.length === 0 ? (
        <EmptyStatePanel
          title="No matching client records"
          description="Try clearing your search or selecting a different industry category."
          action={
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategoryFilter("All");
                setStatusFilter("All");
              }}
              className="dw-btn-secondary px-4 py-2 text-xs"
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <div className="rounded-lg border border-brand-border bg-brand-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse min-w-[980px]">
              <thead className="bg-brand-ice border-b border-brand-border text-brand-navy">
                <tr>
                  <th className="px-4 py-3 font-semibold border-r border-brand-border">
                    <button
                      type="button"
                      onClick={() => toggleSort("businessName")}
                      className="inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Business Name</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3 font-semibold border-r border-brand-border">
                    <button
                      type="button"
                      onClick={() => toggleSort("category")}
                      className="inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Category</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3 font-semibold border-r border-brand-border">
                    Location
                  </th>
                  <th className="px-4 py-3 font-semibold border-r border-brand-border">
                    Services Provided
                  </th>
                  <th className="px-4 py-3 font-semibold border-r border-brand-border">
                    <button
                      type="button"
                      onClick={() => toggleSort("projectStatus")}
                      className="inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Project Status</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3 font-semibold border-r border-brand-border">
                    <button
                      type="button"
                      onClick={() => toggleSort("startDate")}
                      className="inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>Start / Completion</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3 font-semibold">Portfolio &amp; Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {paginated.map((client) => (
                  <tr
                    key={client.id}
                    className="hover:bg-brand-ice/50 transition-colors"
                  >
                    <td className="px-4 py-3 border-r border-brand-border font-medium text-brand-navy">
                      <Link
                        href={`/admin/clients/${client.id}`}
                        className="hover:text-brand-ink-blue hover:underline block"
                      >
                        {client.businessName}
                      </Link>
                      <span className="text-[11px] text-brand-slate">
                        {client.isDemo ? "Sample Record" : "Verified Case Study"}
                      </span>
                    </td>
                    <td className="px-4 py-3 border-r border-brand-border text-brand-slate">
                      {client.category}
                    </td>
                    <td className="px-4 py-3 border-r border-brand-border text-brand-slate">
                      {client.location}
                    </td>
                    <td className="px-4 py-3 border-r border-brand-border text-brand-navy max-w-[240px]">
                      {client.servicesProvided.join(", ")}
                    </td>
                    <td className="px-4 py-3 border-r border-brand-border">
                      <div className="space-y-1.5">
                        <StatusBadge status={client.projectStatus} />
                        <select
                          aria-label={`Update status for ${client.businessName}`}
                          value={client.projectStatus}
                          onChange={(e) =>
                            updateClient(client.id, {
                              projectStatus: e.target.value as ProjectStatus,
                            })
                          }
                          className="block w-full rounded border border-brand-border bg-brand-white px-2 py-1 text-[11px] text-brand-navy"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-4 py-3 border-r border-brand-border text-brand-slate whitespace-nowrap">
                      <div>Start: {client.startDate}</div>
                      <div>End: {client.completionDate}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap space-x-2">
                      <Link
                        href={`/admin/clients/${client.id}`}
                        className="inline-flex items-center gap-1 rounded border border-brand-border bg-brand-ice px-2.5 py-1 text-[11px] font-medium text-brand-navy hover:border-brand-blue"
                      >
                        Profile
                      </Link>
                      <Link
                        href={client.portfolioLink}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-ink-blue hover:underline"
                      >
                        <span>Work</span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-4 py-3 border-t border-brand-border bg-brand-ice flex items-center justify-between text-xs text-brand-slate">
            <span>
              Showing {(safePage - 1) * pageSize + 1}–
              {Math.min(safePage * pageSize, filtered.length)} of {filtered.length} records
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded border border-brand-border bg-brand-card px-2.5 py-1 text-brand-navy disabled:opacity-40 cursor-pointer"
              >
                Prev
              </button>
              <span className="font-medium text-brand-navy">
                Page {safePage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded border border-brand-border bg-brand-card px-2.5 py-1 text-brand-navy disabled:opacity-40 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
