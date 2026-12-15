"use client";

import React, { useState } from "react";
import { Check, XCircle } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner } from "@/components/admin/AdminUi";

export default function AdminServiceFeaturesPage() {
  const { services } = useEcosystem();
  const [selectedId, setSelectedId] = useState(services[0]?.id || "svc-1");
  const current = services.find((s) => s.id === selectedId) || services[0];

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Service Feature & Exclusion Matrix"
        detail="Full feature deliverables preserved without silently merging or deleting overlapping items (such as Instagram Boosting vs. Meta Ads or Shopping Ads vs. Google Shopping Ads)."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 rounded-lg border border-brand-border bg-brand-card divide-y divide-brand-border overflow-hidden">
          {services.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => setSelectedId(svc.id)}
              className={`w-full px-4 py-3 text-left text-xs font-medium transition-colors cursor-pointer ${
                svc.id === current.id
                  ? "bg-brand-blue text-white"
                  : "text-brand-navy hover:bg-brand-ice"
              }`}
            >
              <div>{svc.name}</div>
              <div
                className={`text-[11px] mt-0.5 ${
                  svc.id === current.id ? "text-white/80" : "text-brand-slate"
                }`}
              >
                {svc.features.length} Approved Features
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 rounded-lg border border-brand-border bg-brand-card p-6 space-y-6">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-brand-blue">
              {current.category}
            </div>
            <h2 className="font-editorial text-2xl font-medium text-brand-navy">
              {current.name}
            </h2>
            <p className="text-sm text-brand-slate">{current.shortDescription}</p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-brand-navy">
              Included Deliverables ({current.features.length})
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {current.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2 rounded border border-brand-border bg-brand-ice px-3 py-2 text-xs text-brand-navy"
                >
                  <Check className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-brand-navy">
              Standard Exclusions / Optional Scope
            </h3>
            <ul className="space-y-2">
              {current.exclusions.map((ex) => (
                <li
                  key={ex}
                  className="flex items-start gap-2 rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-slate"
                >
                  <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
