"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import { formatInr } from "@/lib/ecosystem-mock";

export default function AdminServicesCatalogPage() {
  const { services } = useEcosystem();

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Source-of-Truth 8-Service Catalog"
        detail="Preserves all 8 approved DIGITEE WORLD categories, inclusions, and transparent exclusions. Base pricing remains unconfigured until owner sign-off."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {services.map((svc) => (
          <div
            key={svc.id}
            className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-brand-blue">
                  {svc.category}
                </span>
                <StatusBadge status={svc.pricingStatus} />
              </div>
              <h2 className="font-editorial text-xl font-medium text-brand-navy">
                {svc.name}
              </h2>
              <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                {svc.shortDescription}
              </p>

              <div className="text-xs font-medium text-brand-navy">
                Base Rate:{" "}
                {svc.basePriceApproved !== null
                  ? `${formatInr(svc.basePriceApproved)} (Draft Session Value)`
                  : "Awaiting Owner Approval"}
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-brand-navy pt-1">
                {svc.features.slice(0, 6).map((f) => (
                  <li key={f} className="flex items-start gap-1.5">
                    <Check className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between border-t border-brand-border pt-3 text-xs">
              <Link
                href="/admin/service-features"
                className="text-brand-ink-blue font-medium hover:underline"
              >
                Inspect All Features &amp; Exclusions
              </Link>
              <Link
                href="/admin/pricing"
                className="inline-flex items-center gap-1 text-brand-navy font-medium hover:text-brand-ink-blue"
              >
                <span>Pricing Controls</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
