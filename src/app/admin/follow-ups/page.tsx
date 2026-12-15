"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, Plus } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import type { FollowUpRecord } from "@/lib/ecosystem-types";

export default function AdminFollowUpsPage() {
  const { followUps, employees, addFollowUp, toggleFollowUpComplete } =
    useEcosystem();
  const [viewMode, setViewMode] = useState<"List" | "Calendar">("List");
  const [stateFilter, setStateFilter] = useState<"All" | "Upcoming" | "Overdue" | "Completed">("All");

  const [clientOrLead, setClientOrLead] = useState("");
  const [dueDate, setDueDate] = useState("2026-12-19");
  const [channel, setChannel] = useState<FollowUpRecord["channel"]>("Call");
  const [notes, setNotes] = useState("");

  const filtered = followUps.filter(
    (f) => stateFilter === "All" || f.state === stateFilter
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientOrLead.trim()) return;
    addFollowUp({
      clientOrLead: clientOrLead.trim(),
      owner: employees[0]?.name || "Chanchal Singh",
      dueDate,
      channel,
      state: "Upcoming",
      notes: notes.trim() || "Follow-up scheduled in demo UI state.",
    });
    setClientOrLead("");
    setNotes("");
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Follow-ups & Scheduled Reminders (Demo UI)"
        detail="Track upcoming, overdue, and completed sales or client follow-ups across list and calendar schedule views."
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["All", "Upcoming", "Overdue", "Completed"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStateFilter(tab)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium cursor-pointer ${
                stateFilter === tab
                  ? "bg-brand-blue text-white"
                  : "border border-brand-border bg-brand-card text-brand-navy"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {(["List", "Calendar"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewMode(mode)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium cursor-pointer ${
                viewMode === mode
                  ? "bg-brand-navy text-white"
                  : "border border-brand-border bg-brand-card text-brand-navy"
              }`}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>{mode} View</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          {viewMode === "List" ? (
            filtered.map((fu) => (
              <div
                key={fu.id}
                className="rounded-lg border border-brand-border bg-brand-card p-5 flex flex-wrap items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-editorial text-lg font-medium text-brand-navy">
                      {fu.clientOrLead}
                    </span>
                    <StatusBadge status={fu.state} />
                  </div>
                  <p className="text-sm text-brand-slate">{fu.notes}</p>
                  <div className="text-xs text-brand-slate">
                    Owner: {fu.owner} · Due: {fu.dueDate} · Channel: {fu.channel}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFollowUpComplete(fu.id)}
                  className="dw-btn-secondary px-3 py-1.5 text-xs shrink-0"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>
                    {fu.state === "Completed" ? "Reopen" : "Mark Completed"}
                  </span>
                </button>
              </div>
            ))
          ) : (
            <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-4">
              <h2 className="font-editorial text-lg font-medium text-brand-navy">
                Follow-up Calendar Grid (Demo Dates)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {filtered.map((fu) => (
                  <div
                    key={fu.id}
                    className="rounded border border-brand-border bg-brand-ice p-3.5 space-y-1.5 text-xs"
                  >
                    <div className="font-semibold text-brand-blue">
                      {fu.dueDate}
                    </div>
                    <div className="font-medium text-brand-navy">
                      {fu.clientOrLead}
                    </div>
                    <StatusBadge status={fu.state} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Add Follow-up */}
        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 rounded-lg border border-brand-border bg-brand-card p-5 space-y-4"
        >
          <div className="flex items-center gap-2 text-brand-blue">
            <Plus className="h-4 w-4" />
            <h2 className="font-editorial text-lg font-medium text-brand-navy">
              Schedule Follow-up
            </h2>
          </div>
          <input
            type="text"
            required
            placeholder="Client or Lead Name *"
            value={clientOrLead}
            onChange={(e) => setClientOrLead(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <select
            value={channel}
            onChange={(e) =>
              setChannel(e.target.value as FollowUpRecord["channel"])
            }
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          >
            <option value="Call">Call</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Email">Email</option>
            <option value="Visit">Visit</option>
          </select>
          <textarea
            rows={3}
            placeholder="Follow-up discussion notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <button type="submit" className="dw-btn-primary w-full py-2 text-xs">
            Save Follow-up (Demo State)
          </button>
        </form>
      </div>
    </div>
  );
}
