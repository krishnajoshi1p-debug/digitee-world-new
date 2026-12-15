"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import type { ProposalRecord } from "@/lib/ecosystem-types";

export default function AdminProposalsPage() {
  const { proposals, clients, services, addProposal } = useEcosystem();
  const [clientId, setClientId] = useState(clients[0]?.id || "cli-04");
  const [title, setTitle] = useState("");
  const [selectedService, setSelectedService] = useState(
    services[0]?.name || "Basic Website"
  );
  const [summary, setSummary] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const c = clients.find((x) => x.id === clientId);
    addProposal({
      title: `${title.trim()} (Demo)`,
      clientId,
      clientName: c?.businessName || "Sample Client",
      services: [selectedService],
      summary:
        summary.trim() ||
        "Tailored scope & strategy summary created in demo UI state.",
      status: "Draft",
    });
    setTitle("");
    setSummary("");
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Client Proposals Queue (Demo UI)"
        detail="Create and review scope proposals linked cleanly with PPT Presentations and INR Quotations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          {proposals.map((prop: ProposalRecord) => (
            <div
              key={prop.id}
              className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-xl font-medium text-brand-navy">
                  {prop.title}
                </h2>
                <StatusBadge status={prop.status} />
              </div>
              <div className="text-xs font-medium text-brand-blue">
                Client: {prop.clientName} · Updated {prop.updatedAt}
              </div>
              <p className="text-sm text-brand-slate">{prop.summary}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-brand-border text-xs">
                <div className="text-brand-navy">
                  Scope: {prop.services.join(" · ")}
                </div>
                <div className="flex gap-3">
                  <Link
                    href="/admin/presentations"
                    className="text-brand-ink-blue hover:underline"
                  >
                    Open in PPT Builder
                  </Link>
                  <Link
                    href="/admin/quotations"
                    className="text-brand-ink-blue hover:underline"
                  >
                    Attach ₹ Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 rounded-lg border border-brand-border bg-brand-card p-5 space-y-4"
        >
          <div className="flex items-center gap-2 text-brand-blue">
            <Plus className="h-4 w-4" />
            <h2 className="font-editorial text-lg font-medium text-brand-navy">
              New Proposal Draft
            </h2>
          </div>
          <select
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.businessName}
              </option>
            ))}
          </select>
          <input
            type="text"
            required
            placeholder="Proposal Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          >
            {services.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
          <textarea
            rows={3}
            placeholder="Executive summary..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <button type="submit" className="dw-btn-primary w-full py-2 text-xs">
            Save Proposal Draft (Demo UI)
          </button>
        </form>
      </div>
    </div>
  );
}
