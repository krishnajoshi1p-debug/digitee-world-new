"use client";

import React, { useState } from "react";
import { Download, Eye, FileText, Plus, Search, Upload } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import {
  DemoModeBanner,
  InternalOnlyBadge,
  PendingBackendAction,
  StatusBadge,
} from "@/components/admin/AdminUi";
import { DOCUMENT_CATEGORIES } from "@/lib/ecosystem-mock";
import type { DocumentCategory, DocumentRecord } from "@/lib/ecosystem-types";

export default function AdminDocumentsVaultPage() {
  const { documents, addDocument } = useEcosystem();
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [previewDoc, setPreviewDoc] = useState<DocumentRecord | null>(
    documents[0] || null
  );
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] =
    useState<DocumentCategory>("Company profile");
  const [newAccess, setNewAccess] =
    useState<DocumentRecord["accessLabel"]>("Internal Only");

  const filtered = documents.filter((d) => {
    const matchesCat =
      categoryFilter === "All" || d.category === categoryFilter;
    const matchesQ =
      !search.trim() ||
      d.title.toLowerCase().includes(search.toLowerCase().trim());
    return matchesCat && matchesQ;
  });

  const handleRegisterDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addDocument({
      title: `${newTitle.trim()} (Demo Entry)`,
      category: newCategory,
      fileType: "PDF",
      version: "v1.0",
      accessLabel: newAccess,
      status: "Draft",
      sizeLabel: "Pending Binary Storage",
      previewExcerpt:
        "Metadata entry created in frontend UI state. Private file upload & encryption await Backend Integration Phase.",
    });
    setNewTitle("");
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Company Document Vault (Module 12 · Mock File Records & Preview)"
        detail="Organize Company profile, Brochures, Service docs, Presentations, Proposals, Quotations, GST, Legal, Brand assets & Project reports. Sensitive files never live in public folders; encrypted bucket storage awaits Backend Phase."
      />

      {/* Category Pills & Search */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="h-4 w-4 text-brand-slate absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search vault documents..."
              aria-label="Search vault documents"
              className="w-full rounded border border-brand-border bg-brand-card pl-9 pr-3 py-2 text-xs text-brand-navy"
            />
          </div>
          <PendingBackendAction
            label="Upload Encrypted File"
            actionDescription="Private object storage (Supabase Storage / S3) belongs to Backend Phase."
            variant="primary"
            icon={<Upload className="h-3.5 w-3.5" />}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategoryFilter("All")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
              categoryFilter === "All"
                ? "bg-brand-blue text-white"
                : "border border-brand-border bg-brand-card text-brand-navy"
            }`}
          >
            All Categories ({documents.length})
          </button>
          {DOCUMENT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                categoryFilter === cat
                  ? "bg-brand-blue text-white"
                  : "border border-brand-border bg-brand-card text-brand-navy"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Document Table */}
        <div className="lg:col-span-7 space-y-3">
          {filtered.map((doc) => (
            <div
              key={doc.id}
              onClick={() => setPreviewDoc(doc)}
              className={`rounded-lg border p-4 space-y-2 cursor-pointer transition-colors ${
                previewDoc?.id === doc.id
                  ? "border-brand-blue bg-brand-card"
                  : "border-brand-border bg-brand-card hover:border-brand-blue/60"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <FileText className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
                  <div>
                    <h2 className="font-medium text-sm text-brand-navy">
                      {doc.title}
                    </h2>
                    <div className="text-[11px] text-brand-slate">
                      {doc.category} · {doc.fileType} · {doc.version} · {doc.sizeLabel}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {doc.accessLabel === "Internal Only" ? (
                    <InternalOnlyBadge />
                  ) : (
                    <StatusBadge status={doc.accessLabel} />
                  )}
                  <StatusBadge status={doc.status} />
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-brand-slate pt-1">
                <span>Updated: {doc.updatedAt}</span>
                <span className="inline-flex items-center gap-1 text-brand-ink-blue font-medium">
                  <Eye className="h-3 w-3" />
                  <span>Preview Metadata</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Preview + Register Draft */}
        <div className="lg:col-span-5 space-y-6">
          {previewDoc ? (
            <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-brand-blue">
                  Document Preview ({previewDoc.version})
                </span>
                <StatusBadge status={previewDoc.accessLabel} />
              </div>
              <h3 className="font-editorial text-xl font-medium text-brand-navy">
                {previewDoc.title}
              </h3>
              <p className="text-xs text-brand-slate leading-relaxed rounded border border-brand-border bg-brand-ice p-3.5">
                {previewDoc.previewExcerpt}
              </p>
              <div className="text-[11px] text-brand-slate">
                Version History: {previewDoc.version} (Current) · Updated{" "}
                {previewDoc.updatedAt}
              </div>
              <PendingBackendAction
                label="Download File"
                actionDescription="Signed private storage download URLs are generated in Backend Phase."
                icon={<Download className="h-3.5 w-3.5" />}
              />
            </div>
          ) : null}

          <form
            onSubmit={handleRegisterDraft}
            className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3"
          >
            <div className="flex items-center gap-2 text-brand-blue">
              <Plus className="h-4 w-4" />
              <h3 className="font-editorial text-lg font-medium text-brand-navy">
                Log Document Slot (Demo State)
              </h3>
            </div>
            <input
              type="text"
              required
              placeholder="Document Title *"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
            <select
              value={newCategory}
              onChange={(e) =>
                setNewCategory(e.target.value as DocumentCategory)
              }
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            >
              {DOCUMENT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={newAccess}
              onChange={(e) =>
                setNewAccess(
                  e.target.value as DocumentRecord["accessLabel"]
                )
              }
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            >
              <option value="Internal Only">Internal Only</option>
              <option value="Client Shared">Client Shared</option>
              <option value="Public Marketing">Public Marketing</option>
            </select>
            <button type="submit" className="dw-btn-primary w-full py-2 text-xs">
              Add Metadata Record
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
