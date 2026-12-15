"use client";

import React from "react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import { formatInr } from "@/lib/ecosystem-mock";
import type { DealStage } from "@/lib/ecosystem-types";

const DEAL_STAGES: DealStage[] = [
  "Discovery",
  "Qualification",
  "Proposal Sent",
  "Negotiation",
  "Won",
  "Lost",
];

export default function AdminDealsPage() {
  const { deals, updateDealStage } = useEcosystem();

  const totalPipeline = deals
    .filter((d) => d.stage !== "Lost")
    .reduce((sum, d) => sum + d.estimatedValueInr, 0);

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title={`CRM Sales Pipeline · Illustrative Demo Total: ${formatInr(totalPipeline)}`}
        detail="Switch deal stages across Discovery, Qualification, Proposal Sent, Negotiation, Won, and Lost. Amounts represent demo estimates awaiting owner approval."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {DEAL_STAGES.map((stage) => {
          const items = deals.filter((d) => d.stage === stage);
          return (
            <div
              key={stage}
              className="rounded-lg border border-brand-border bg-brand-card p-4 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-brand-border pb-2.5">
                <h2 className="font-editorial text-base font-medium text-brand-navy">
                  {stage}
                </h2>
                <span className="text-xs font-semibold text-brand-blue">
                  {items.length}
                </span>
              </div>

              {items.length === 0 ? (
                <p className="text-xs text-brand-slate py-4 text-center">
                  No demo deals in {stage}.
                </p>
              ) : (
                items.map((deal) => (
                  <div
                    key={deal.id}
                    className="rounded border border-brand-border bg-brand-ice p-3.5 space-y-2 text-xs"
                  >
                    <div className="font-semibold text-brand-navy">
                      {deal.title}
                    </div>
                    <div className="text-brand-slate">{deal.clientName}</div>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-brand-blue">
                        {formatInr(deal.estimatedValueInr)}
                      </span>
                      <StatusBadge status={deal.approvalStatus} />
                    </div>
                    <div className="text-[11px] text-brand-slate">
                      Owner: {deal.owner} · Close: {deal.expectedClose}
                    </div>
                    <select
                      aria-label={`Move deal stage for ${deal.title}`}
                      value={deal.stage}
                      onChange={(e) =>
                        updateDealStage(deal.id, e.target.value as DealStage)
                      }
                      className="w-full rounded border border-brand-border bg-brand-white px-2 py-1.5 text-[11px] text-brand-navy"
                    >
                      {DEAL_STAGES.map((s) => (
                        <option key={s} value={s}>
                          Move to: {s}
                        </option>
                      ))}
                    </select>
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
