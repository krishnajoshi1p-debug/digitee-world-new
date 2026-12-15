"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import { formatInr } from "@/lib/ecosystem-mock";

export default function AdminPackagesPage() {
  const { packages } = useEcosystem();

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Website Packages Matrix (Basic · Professional · E-commerce)"
        detail="Preserves every page scope and feature from the official service inventory. No prices are invented or displayed publicly without Project Owner approval."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="rounded-lg border border-brand-border bg-brand-card p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-brand-blue">
                  {pkg.pageScope}
                </span>
                <StatusBadge
                  status={
                    pkg.approvedPriceInr !== null
                      ? formatInr(pkg.approvedPriceInr)
                      : "Owner Approval Pending"
                  }
                />
              </div>
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                {pkg.name}
              </h2>
              <p className="text-xs text-brand-slate">
                Support Window: {pkg.supportWindow}
              </p>
              <ul className="space-y-2 pt-2 border-t border-brand-border">
                {pkg.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 text-xs text-brand-navy"
                  >
                    <Check className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/admin/pricing"
              className="dw-btn-secondary w-full py-2 text-xs"
            >
              Configure Draft Price Estimate
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
