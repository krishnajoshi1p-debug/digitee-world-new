"use client";

import React, { useState } from "react";
import { Lock } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import {
  DemoModeBanner,
  InternalOnlyBadge,
} from "@/components/admin/AdminUi";
import { BrandLogo } from "@/components/BrandLogo";

export default function AdminCompanyProfilePage() {
  const { companyConfig, updateCompanyConfig } = useEcosystem();
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="DIGITEE WORLD Company Profile (Public vs. Private Governance)"
        detail="Public contact details match official verified records. Private registration IDs, billing details, and street-level pins stay isolated from public frontend metadata until Backend CMS integration."
      />

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Public Brand &amp; Contact Profile (UI Draft)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Company Name
              </label>
              <input
                type="text"
                value={companyConfig.companyName}
                onChange={(e) =>
                  updateCompanyConfig({ companyName: e.target.value })
                }
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Tagline (Confirm Official Version With Owner)
              </label>
              <input
                type="text"
                value={companyConfig.tagline}
                onChange={(e) =>
                  updateCompanyConfig({ tagline: e.target.value })
                }
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Kota Phone
              </label>
              <input
                type="text"
                value={companyConfig.primaryPhone}
                onChange={(e) =>
                  updateCompanyConfig({ primaryPhone: e.target.value })
                }
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Indore Phone
              </label>
              <input
                type="text"
                value={companyConfig.secondaryPhone}
                onChange={(e) =>
                  updateCompanyConfig({ secondaryPhone: e.target.value })
                }
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Primary Email
              </label>
              <input
                type="email"
                value={companyConfig.primaryEmail}
                onChange={(e) =>
                  updateCompanyConfig({ primaryEmail: e.target.value })
                }
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-brand-navy">
                Secondary Email
              </label>
              <input
                type="email"
                value={companyConfig.secondaryEmail}
                onChange={(e) =>
                  updateCompanyConfig({ secondaryEmail: e.target.value })
                }
                className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Kota Head Office Location Note
            </label>
            <input
              type="text"
              value={companyConfig.kotaAddress}
              onChange={(e) =>
                updateCompanyConfig({ kotaAddress: e.target.value })
              }
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
          </div>

          <button type="submit" className="dw-btn-primary px-5 py-2 text-xs">
            Save Temporary UI Preview
          </button>

          {savedNotice ? (
            <p className="text-xs text-brand-blue font-medium">
              Updated in session state (database persistence pending Backend Phase).
            </p>
          ) : null}
        </div>

        {/* Right: Brand Identity & Internal Governance */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3">
            <h3 className="font-editorial text-lg font-medium text-brand-navy">
              Supplied Brand Logo (Locked)
            </h3>
            <div className="rounded border border-brand-border bg-brand-ice p-4 flex justify-center">
              <BrandLogo />
            </div>
            <p className="text-xs text-brand-slate">
              Original DIGITEE WORLD supplied logo preserved unchanged across public &amp; workspace portals.
            </p>
          </div>

          <div className="rounded-lg border border-amber-600/35 bg-brand-card p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-brand-navy inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" />
                <span>Private Compliance Zone</span>
              </span>
              <InternalOnlyBadge />
            </div>
            <p className="text-xs text-brand-slate leading-relaxed">
              {companyConfig.gstStatusNote}
            </p>
            <p className="text-xs text-brand-slate leading-relaxed">
              {companyConfig.internalBankReminder}
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
