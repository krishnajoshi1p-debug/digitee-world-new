"use client";

import React, { useState } from "react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner } from "@/components/admin/AdminUi";
import { ThemeToggleButton } from "@/components/ThemeToggleButton";
import { MotionToggleButton } from "@/components/MotionToggleButton";

export default function AdminSettingsPage() {
  const { companyConfig, updateCompanyConfig } = useEcosystem();
  const [defaultTemplate, setDefaultTemplate] = useState("Custom Client Proposal");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Ecosystem & Workspace Settings (Frontend Preferences Only)"
        detail="Manage UI theme, motion preferences, document template defaults, and notification toggles. Persistent user preferences and server webhooks belong to Backend Phase."
      />

      {statusMsg ? (
        <div
          role="status"
          className="rounded border border-brand-border bg-brand-card px-4 py-2.5 text-xs text-brand-navy"
        >
          {statusMsg}
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Display &amp; Accessibility Preferences
          </h2>
          <div className="flex items-center justify-between border-b border-brand-border pb-3 text-xs">
            <div>
              <div className="font-medium text-brand-navy">
                Website &amp; Portal Color Mode
              </div>
              <div className="text-brand-slate">
                Switch between Dark Mode and Light Corporate Blue
              </div>
            </div>
            <ThemeToggleButton />
          </div>
          <div className="flex items-center justify-between text-xs">
            <div>
              <div className="font-medium text-brand-navy">
                Animation Preference
              </div>
              <div className="text-brand-slate">
                Toggle reduced motion across pages
              </div>
            </div>
            <MotionToggleButton />
          </div>
        </div>

        <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Document &amp; Notification Controls (Demo UI)
          </h2>
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Default Presentation Template
            </label>
            <select
              value={defaultTemplate}
              onChange={(e) => {
                setDefaultTemplate(e.target.value);
                setStatusMsg(`Default presentation template set to ${e.target.value} (Demo UI).`);
              }}
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            >
              <option>Custom Client Proposal</option>
              <option>Company Profile</option>
              <option>Website Development</option>
              <option>Google Business Profile</option>
            </select>
          </div>

          <label className="flex items-center justify-between text-xs text-brand-navy cursor-pointer">
            <span>New Lead Email Alert Toggle (Backend Pending)</span>
            <input
              type="checkbox"
              checked={companyConfig.notificationsEmailAlerts}
              onChange={(e) => {
                updateCompanyConfig({
                  notificationsEmailAlerts: e.target.checked,
                });
                setStatusMsg("Notification preference updated in frontend demo state.");
              }}
            />
          </label>

          <label className="flex items-center justify-between text-xs text-brand-navy cursor-pointer">
            <span>Daily Follow-up Digest Toggle (Backend Pending)</span>
            <input
              type="checkbox"
              checked={companyConfig.notificationsFollowUpDigest}
              onChange={(e) => {
                updateCompanyConfig({
                  notificationsFollowUpDigest: e.target.checked,
                });
                setStatusMsg("Digest preference updated in frontend demo state.");
              }}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
