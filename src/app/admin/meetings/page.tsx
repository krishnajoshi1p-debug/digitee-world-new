"use client";

import React, { useState } from "react";
import { Calendar, Plus, Users } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import type { MeetingRecord } from "@/lib/ecosystem-types";

export default function AdminMeetingsPage() {
  const { meetings, addMeeting } = useEcosystem();
  const [title, setTitle] = useState("");
  const [clientOrLead, setClientOrLead] = useState("");
  const [dateTime, setDateTime] = useState("2026-12-20 · 03:00 PM");
  const [mode, setMode] = useState<MeetingRecord["mode"]>("In-person (Kota)");
  const [discussionNotes, setDiscussionNotes] = useState("");
  const [nextSteps, setNextSteps] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !clientOrLead.trim()) return;
    addMeeting({
      title: `${title.trim()} (Demo)`,
      clientOrLead: clientOrLead.trim(),
      dateTime,
      mode,
      discussionNotes:
        discussionNotes.trim() || "Initial scoping meeting logged in demo UI.",
      nextSteps: nextSteps.trim() || "Send tailored proposal deck.",
      attendees: ["Chanchal Singh"],
    });
    setTitle("");
    setClientOrLead("");
    setDiscussionNotes("");
    setNextSteps("");
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Client & Discovery Meetings (Demo UI)"
        detail="Log meeting schedules, Kota/Indore or remote modes, discussion notes, and clear next steps."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          {meetings.map((m) => (
            <div
              key={m.id}
              className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-editorial text-xl font-medium text-brand-navy">
                  {m.title}
                </h2>
                <StatusBadge status={m.mode} />
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-brand-slate">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-brand-blue" />
                  {m.dateTime}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-brand-blue" />
                  {m.attendees.join(", ")}
                </span>
              </div>
              <div className="text-xs font-medium text-brand-navy">
                Client / Prospect: {m.clientOrLead}
              </div>
              <div className="rounded border border-brand-border bg-brand-ice p-3.5 space-y-1.5 text-xs">
                <div>
                  <span className="font-semibold text-brand-navy">Notes: </span>
                  <span className="text-brand-slate">{m.discussionNotes}</span>
                </div>
                <div>
                  <span className="font-semibold text-brand-navy">Next Steps: </span>
                  <span className="text-brand-slate">{m.nextSteps}</span>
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
              Add Meeting Record
            </h2>
          </div>
          <input
            type="text"
            required
            placeholder="Meeting Title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <input
            type="text"
            required
            placeholder="Client / Lead *"
            value={clientOrLead}
            onChange={(e) => setClientOrLead(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <input
            type="text"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as MeetingRecord["mode"])}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          >
            <option value="In-person (Kota)">In-person (Kota)</option>
            <option value="Video Call">Video Call</option>
            <option value="Phone Call">Phone Call</option>
          </select>
          <textarea
            rows={2}
            placeholder="Discussion notes..."
            value={discussionNotes}
            onChange={(e) => setDiscussionNotes(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <input
            type="text"
            placeholder="Next Steps"
            value={nextSteps}
            onChange={(e) => setNextSteps(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
          />
          <button type="submit" className="dw-btn-primary w-full py-2 text-xs">
            Save Meeting (Demo State)
          </button>
        </form>
      </div>
    </div>
  );
}
