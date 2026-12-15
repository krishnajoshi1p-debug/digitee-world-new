"use client";

import React, { useState } from "react";
import { Download, Lock, Plus, Trash2 } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import {
  DemoModeBanner,
  InternalOnlyBadge,
  PendingBackendAction,
  StatusBadge,
} from "@/components/admin/AdminUi";
import { formatInr } from "@/lib/ecosystem-mock";
import type { QuotationLineItem } from "@/lib/ecosystem-types";

export default function AdminQuotationsPage() {
  const {
    quotations,
    clients,
    services,
    addQuotation,
    updateQuotationStatus,
  } = useEcosystem();

  const [clientId, setClientId] = useState(clients[3]?.id || clients[0]?.id || "cli-04");
  const [validUntil, setValidUntil] = useState("2027-01-15");
  const [items, setItems] = useState<QuotationLineItem[]>([
    {
      id: "tmp-1",
      serviceName: services[1]?.name || "Professional Website",
      description: "Up to 15 pages, SEO setup & analytics (Sample UI estimate)",
      quantity: 1,
      unitPriceInr: 25000,
    },
  ]);
  const [discountInr, setDiscountInr] = useState(0);
  const [additionalChargesInr, setAdditionalChargesInr] = useState(0);
  const [gstEnabled, setGstEnabled] = useState(false);
  const [gstPercent, setGstPercent] = useState(18);
  const [gstNote, setGstNote] = useState(
    "Tax applicability configurable once official billing details are confirmed."
  );
  const [paymentTerms, setPaymentTerms] = useState(
    "50% advance upon approval, 50% prior to live launch."
  );
  const [termsText, setTermsText] = useState(
    "Domain, hosting, and paid Google/Meta ad spend are excluded unless itemized separately."
  );
  const [internalCostEstimateInr, setInternalCostEstimateInr] = useState(11000);
  const [activePreviewId, setActivePreviewId] = useState<string | null>(
    quotations[0]?.id || null
  );

  const subtotal = items.reduce(
    (sum, it) => sum + Math.max(0, it.quantity) * Math.max(0, it.unitPriceInr),
    0
  );
  const afterDiscount = Math.max(
    0,
    subtotal - Math.max(0, discountInr) + Math.max(0, additionalChargesInr)
  );
  const taxAmount = gstEnabled ? Math.round((afterDiscount * gstPercent) / 100) : 0;
  const grandTotal = afterDiscount + taxAmount;
  const estimatedMargin = afterDiscount - Math.max(0, internalCostEstimateInr);

  const addLineItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `tmp-${Date.now()}`,
        serviceName: services[0]?.name || "Basic Website",
        description: "Additional scope item (Demo)",
        quantity: 1,
        unitPriceInr: 10000,
      },
    ]);
  };

  const removeLineItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const updateLine = (id: string, patch: Partial<QuotationLineItem>) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const handleSave = (status: "Draft" | "Pending Approval") => {
    const client = clients.find((c) => c.id === clientId);
    addQuotation({
      quoteNumber: `DW-QT-${new Date().getFullYear()}-${quotations.length + 15} (Demo)`,
      clientId,
      clientName: client?.businessName || "Sample Client",
      validUntil,
      items,
      discountInr,
      additionalChargesInr,
      gstEnabled,
      gstPercent,
      gstNote,
      paymentTerms,
      termsText,
      internalCostEstimateInr,
      status,
    });
  };

  const previewQuote =
    quotations.find((q) => q.id === activePreviewId) || quotations[0];

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Pricing & INR Quotation Builder (Module 06 Demo)"
        detail="Build client quotations with Indian Rupee formatting, editable GST toggle (never fabricating any GSTIN), separated internal cost estimates, Draft/Approval states, and backend-pending PDF export."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Builder Form */}
        <div className="lg:col-span-7 rounded-lg border border-brand-border bg-brand-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-editorial text-2xl font-medium text-brand-navy">
              Create Quotation Draft
            </h2>
            <span className="text-xs text-brand-slate">
              Indian Rupee (₹ INR)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                1. Select Client
              </label>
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
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Quotation Validity Date
              </label>
              <input
                type="date"
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
          </div>

          {/* Line Items */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-brand-navy">
                2–4. Services &amp; Line Items
              </label>
              <button
                type="button"
                onClick={addLineItem}
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-ink-blue hover:underline cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Line Item</span>
              </button>
            </div>

            {items.map((item) => (
              <div
                key={item.id}
                className="rounded border border-brand-border bg-brand-ice p-3.5 space-y-2.5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <select
                    aria-label="Service line"
                    value={item.serviceName}
                    onChange={(e) =>
                      updateLine(item.id, { serviceName: e.target.value })
                    }
                    className="sm:col-span-6 rounded border border-brand-border bg-brand-white px-2.5 py-1.5 text-xs text-brand-navy"
                  >
                    {services.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    aria-label="Quantity"
                    value={item.quantity}
                    onChange={(e) =>
                      updateLine(item.id, {
                        quantity: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                    className="sm:col-span-2 rounded border border-brand-border bg-brand-white px-2.5 py-1.5 text-xs text-brand-navy"
                  />
                  <input
                    type="number"
                    min={0}
                    step={500}
                    aria-label="Unit Price INR"
                    value={item.unitPriceInr}
                    onChange={(e) =>
                      updateLine(item.id, {
                        unitPriceInr: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="sm:col-span-3 rounded border border-brand-border bg-brand-white px-2.5 py-1.5 text-xs text-brand-navy"
                  />
                  <button
                    type="button"
                    onClick={() => removeLineItem(item.id)}
                    aria-label="Remove line item"
                    className="sm:col-span-1 flex items-center justify-center rounded border border-brand-border bg-brand-card p-1.5 text-brand-slate hover:text-brand-navy cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  aria-label="Line item description"
                  value={item.description}
                  onChange={(e) =>
                    updateLine(item.id, { description: e.target.value })
                  }
                  className="w-full rounded border border-brand-border bg-brand-white px-2.5 py-1.5 text-xs text-brand-navy"
                />
              </div>
            ))}
          </div>

          {/* Discount, Additional Charges & Tax */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Discount (₹ INR)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={discountInr}
                onChange={(e) => setDiscountInr(Number(e.target.value) || 0)}
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Additional Charges (₹ INR)
              </label>
              <input
                type="number"
                min={0}
                step={250}
                value={additionalChargesInr}
                onChange={(e) =>
                  setAdditionalChargesInr(Number(e.target.value) || 0)
                }
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy flex items-center justify-between">
                <span>Apply GST (%)</span>
                <input
                  type="checkbox"
                  checked={gstEnabled}
                  onChange={(e) => setGstEnabled(e.target.checked)}
                />
              </label>
              <input
                type="number"
                min={0}
                max={28}
                disabled={!gstEnabled}
                value={gstPercent}
                onChange={(e) => setGstPercent(Number(e.target.value) || 0)}
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy disabled:opacity-50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Tax Note (No Fake GSTIN)
              </label>
              <input
                type="text"
                value={gstNote}
                onChange={(e) => setGstNote(e.target.value)}
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Payment Terms
              </label>
              <input
                type="text"
                value={paymentTerms}
                onChange={(e) => setPaymentTerms(e.target.value)}
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Terms &amp; Exclusions
            </label>
            <textarea
              rows={2}
              value={termsText}
              onChange={(e) => setTermsText(e.target.value)}
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
          </div>

          {/* Internal Only Cost Block */}
          <div className="rounded border border-amber-600/35 bg-brand-ice p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-brand-navy inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" />
                <span>Internal Estimated Cost (Hidden from Client Quotation)</span>
              </span>
              <InternalOnlyBadge />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <input
                type="number"
                min={0}
                step={500}
                value={internalCostEstimateInr}
                onChange={(e) =>
                  setInternalCostEstimateInr(Number(e.target.value) || 0)
                }
                aria-label="Internal cost estimate INR"
                className="rounded border border-brand-border bg-brand-white px-3 py-1.5 text-xs text-brand-navy"
              />
              <div className="text-xs text-brand-navy">
                Projected Pre-Tax Margin:{" "}
                <span className="font-semibold text-brand-blue">
                  {formatInr(estimatedMargin)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleSave("Draft")}
              className="dw-btn-secondary px-4 py-2 text-xs"
            >
              Save as Draft (Demo UI)
            </button>
            <button
              type="button"
              onClick={() => handleSave("Pending Approval")}
              className="dw-btn-primary px-4 py-2 text-xs"
            >
              Submit for Owner Approval
            </button>
            <PendingBackendAction
              label="Prepare PDF Export"
              actionDescription="Server-side GST-compliant PDF rendering engine belongs to Backend Phase."
              icon={<Download className="h-3.5 w-3.5" />}
            />
          </div>
        </div>

        {/* Client-Facing Live Calculation & Saved List */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-brand-border pb-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-brand-blue">
                  Client-Facing Calculation Preview
                </div>
                <div className="font-editorial text-xl font-medium text-brand-navy">
                  {clients.find((c) => c.id === clientId)?.businessName}
                </div>
              </div>
              <StatusBadge status="Draft Preview" />
            </div>

            <div className="space-y-2 text-xs">
              {items.map((it) => (
                <div key={it.id} className="flex justify-between gap-2">
                  <span className="text-brand-navy">
                    {it.serviceName} × {it.quantity}
                  </span>
                  <span className="font-medium text-brand-navy">
                    {formatInr(it.quantity * it.unitPriceInr)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-brand-border pt-3 space-y-1.5 text-xs">
              <div className="flex justify-between text-brand-slate">
                <span>Subtotal</span>
                <span>{formatInr(subtotal)}</span>
              </div>
              {discountInr > 0 ? (
                <div className="flex justify-between text-brand-slate">
                  <span>Discount</span>
                  <span>− {formatInr(discountInr)}</span>
                </div>
              ) : null}
              {additionalChargesInr > 0 ? (
                <div className="flex justify-between text-brand-slate">
                  <span>Additional Charges</span>
                  <span>+ {formatInr(additionalChargesInr)}</span>
                </div>
              ) : null}
              <div className="flex justify-between text-brand-slate">
                <span>{gstEnabled ? `GST (${gstPercent}%)` : "GST"}</span>
                <span>{gstEnabled ? formatInr(taxAmount) : "Not Applied / Configurable"}</span>
              </div>
              <div className="flex justify-between border-t border-brand-border pt-2 font-editorial text-lg font-medium text-brand-navy">
                <span>Client Total (Sample)</span>
                <span className="text-brand-blue">{formatInr(grandTotal)}</span>
              </div>
            </div>

            <div className="rounded border border-brand-border bg-brand-ice p-3 text-[11px] text-brand-slate space-y-1">
              <div>Tax Note: {gstNote}</div>
              <div>Payment: {paymentTerms}</div>
              <div>Valid Until: {validUntil}</div>
            </div>
          </div>

          {/* Saved Session Quotations */}
          <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3">
            <h3 className="font-editorial text-lg font-medium text-brand-navy">
              Session Quotations ({quotations.length})
            </h3>
            {quotations.map((q) => (
              <div
                key={q.id}
                onClick={() => setActivePreviewId(q.id)}
                className={`rounded border p-3 text-xs space-y-1.5 cursor-pointer ${
                  previewQuote?.id === q.id
                    ? "border-brand-blue bg-brand-ice"
                    : "border-brand-border bg-brand-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-brand-navy">
                    {q.quoteNumber}
                  </span>
                  <StatusBadge status={q.status} />
                </div>
                <div className="text-brand-slate">{q.clientName}</div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      updateQuotationStatus(q.id, "Approved");
                    }}
                    className="text-[11px] font-medium text-brand-ink-blue hover:underline cursor-pointer"
                  >
                    Approve in UI
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
