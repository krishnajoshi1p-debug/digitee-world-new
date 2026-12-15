"use client";

import React, { useState } from "react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import { formatInr } from "@/lib/ecosystem-mock";

export default function AdminPricingPage() {
  const { services, packages, updateServicePrice, updatePackagePrice } =
    useEcosystem();
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const handleSetPackage = (id: string, val: string) => {
    const parsed = val.trim() === "" ? null : Number(val);
    if (parsed !== null && Number.isNaN(parsed)) return;
    updatePackagePrice(id, parsed);
    setSavedNotice("Updated temporary package pricing draft in UI state.");
  };

  const handleSetService = (id: string, val: string) => {
    const parsed = val.trim() === "" ? null : Number(val);
    if (parsed !== null && Number.isNaN(parsed)) return;
    updateServicePrice(id, parsed);
    setSavedNotice("Updated temporary service rate draft in UI state.");
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Internal Pricing Governance (Owner Approval Required Before Public Publish)"
        detail="Set temporary INR draft rates here for internal quotation & presentation testing. Public pages never invent or display prices unless formally approved in Backend Phase."
      />

      {savedNotice ? (
        <div
          role="status"
          className="rounded border border-brand-border bg-brand-card px-4 py-2.5 text-xs text-brand-navy"
        >
          {savedNotice}
        </div>
      ) : null}

      {/* Package Tier Pricing */}
      <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
        <h2 className="font-editorial text-xl font-medium text-brand-navy">
          Website Package Tier Draft Pricing (INR)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="rounded border border-brand-border bg-brand-ice p-4 space-y-2.5"
            >
              <div className="font-semibold text-sm text-brand-navy">
                {pkg.name}
              </div>
              <div className="text-xs text-brand-slate">{pkg.pageScope}</div>
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-brand-navy">
                  Approved Rate (₹ INR, blank = Pending)
                </label>
                <input
                  type="number"
                  min={0}
                  step={500}
                  value={pkg.approvedPriceInr ?? ""}
                  onChange={(e) => handleSetPackage(pkg.id, e.target.value)}
                  placeholder="Awaiting Owner Rate"
                  className="w-full rounded border border-brand-border bg-brand-white px-3 py-1.5 text-xs text-brand-navy"
                />
              </div>
              <div className="text-[11px] text-brand-blue font-medium">
                {pkg.approvedPriceInr !== null
                  ? `Draft: ${formatInr(pkg.approvedPriceInr)}`
                  : "Custom Quote Only"}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Service Base Rates */}
      <div className="rounded-lg border border-brand-border bg-brand-card overflow-hidden">
        <div className="px-6 py-4 border-b border-brand-border">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            All 8 Service Categories Rate Controls
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[680px]">
            <thead className="bg-brand-ice border-b border-brand-border text-brand-navy">
              <tr>
                <th className="px-4 py-3 font-semibold">Service Name</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Current Status</th>
                <th className="px-4 py-3 font-semibold">Draft INR Input</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {services.map((svc) => (
                <tr key={svc.id}>
                  <td className="px-4 py-3 font-medium text-brand-navy">
                    {svc.name}
                  </td>
                  <td className="px-4 py-3 text-brand-slate">{svc.category}</td>
                  <td className="px-4 py-3">
                    <StatusBadge
                      status={
                        svc.basePriceApproved !== null
                          ? formatInr(svc.basePriceApproved)
                          : svc.pricingStatus
                      }
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min={0}
                      step={500}
                      aria-label={`Set draft price for ${svc.name}`}
                      value={svc.basePriceApproved ?? ""}
                      onChange={(e) => handleSetService(svc.id, e.target.value)}
                      placeholder="Leave blank until approved"
                      className="w-44 rounded border border-brand-border bg-brand-white px-2.5 py-1.5 text-xs text-brand-navy"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
