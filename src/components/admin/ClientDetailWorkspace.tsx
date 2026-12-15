"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Lock, Plus } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import {
  DemoModeBanner,
  EmptyStatePanel,
  InternalOnlyBadge,
  StatusBadge,
} from "@/components/admin/AdminUi";

const TABS = [
  "Overview",
  "Services Purchased",
  "Projects & Work",
  "Meetings & Follow-ups",
  "Proposals & Quotes",
  "Documents",
  "Internal Notes",
  "Activity Timeline",
] as const;

type ProfileTab = (typeof TABS)[number];

export function ClientDetailWorkspace() {
  const params = useParams<{ id: string }>();
  const clientId = params?.id || "";
  const {
    clients,
    projects,
    proposals,
    quotations,
    meetings,
    followUps,
    documents,
    updateClient,
  } = useEcosystem();

  const client = clients.find((c) => c.id === clientId);
  const [activeTab, setActiveTab] = useState<ProfileTab>("Overview");
  const [noteDraft, setNoteDraft] = useState(client?.internalNotes || "");
  const seqRef = useRef(100);

  if (!client) {
    return (
      <EmptyStatePanel
        title="Client Record Not Found"
        description="This client record is not in current demo session state."
        action={
          <Link href="/admin/clients" className="dw-btn-primary px-4 py-2 text-xs">
            Back to Client Database
          </Link>
        }
      />
    );
  }

  const clientProjects = projects.filter((p) => p.clientId === client.id);
  const clientProposals = proposals.filter((p) => p.clientId === client.id);
  const clientQuotes = quotations.filter((q) => q.clientId === client.id);
  const clientMeetings = meetings.filter(
    (m) => m.clientOrLead === client.businessName
  );
  const clientFollowUps = followUps.filter(
    (f) => f.clientOrLead === client.businessName
  );
  const clientDocs = documents.filter((d) => d.accessLabel !== "Public Marketing");

  const saveInternalNote = (e: React.FormEvent) => {
    e.preventDefault();
    seqRef.current += 1;
    updateClient(client.id, {
      internalNotes: noteDraft,
      activities: [
        {
          id: `act-${seqRef.current}`,
          date: "2026-12-15",
          type: "Note",
          summary: "Internal note updated inside temporary UI state.",
          internalOnly: true,
        },
        ...client.activities,
      ],
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/admin/clients"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-ink-blue hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Client Database</span>
        </Link>
        <StatusBadge status={client.projectStatus} />
      </div>

      <DemoModeBanner
        title={`Client Profile: ${client.businessName}`}
        detail="Strict separation enforced: Internal-Only notes and commercial buffers remain excluded from Client Portal and Client Presentation Portal by default."
      />

      {/* Header Summary Card */}
      <div className="rounded-lg border border-brand-border bg-brand-card p-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <div className="text-[11px] text-brand-slate">Business &amp; Contact</div>
          <div className="font-editorial text-xl font-medium text-brand-navy mt-0.5">
            {client.businessName}
          </div>
          <div className="text-xs text-brand-slate mt-1">
            {client.contactPerson}
          </div>
        </div>
        <div>
          <div className="text-[11px] text-brand-slate">Industry &amp; Location</div>
          <div className="text-sm font-medium text-brand-navy mt-1">
            {client.category}
          </div>
          <div className="text-xs text-brand-slate">{client.location}</div>
        </div>
        <div>
          <div className="text-[11px] text-brand-slate">Direct Contact</div>
          <div className="text-xs text-brand-navy mt-1">{client.phone}</div>
          <div className="text-xs text-brand-slate">{client.email}</div>
        </div>
        <div>
          <div className="text-[11px] text-brand-slate">Timeline</div>
          <div className="text-xs text-brand-navy mt-1">
            Start: {client.startDate}
          </div>
          <div className="text-xs text-brand-slate">
            Target / End: {client.completionDate}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Client profile sections"
        className="flex flex-wrap gap-2 border-b border-brand-border pb-3"
      >
        {TABS.map((tab) => {
          const isInternal = tab === "Internal Notes";
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-brand-blue text-white"
                  : "border border-brand-border bg-brand-card text-brand-navy hover:border-brand-blue"
              }`}
            >
              {isInternal ? <Lock className="h-3 w-3" /> : null}
              <span>{tab}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      {activeTab === "Overview" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              Work Completed
            </h2>
            <ul className="space-y-2 text-sm text-brand-slate">
              {client.workCompleted.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-blue shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-3">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              Work Pending
            </h2>
            <ul className="space-y-2 text-sm text-brand-slate">
              {client.workPending.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-brand-cyan shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}

      {activeTab === "Services Purchased" ? (
        <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Active &amp; Purchased Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {client.servicesProvided.map((svc) => (
              <div
                key={svc}
                className="rounded border border-brand-border bg-brand-ice p-4 text-sm font-medium text-brand-navy"
              >
                {svc}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {activeTab === "Projects & Work" ? (
        <div className="space-y-4">
          {clientProjects.length === 0 ? (
            <EmptyStatePanel
              title="No active project board entries linked"
              description="Link or create a project for this client from the Projects module."
            />
          ) : (
            clientProjects.map((prj) => (
              <div
                key={prj.id}
                className="rounded-lg border border-brand-border bg-brand-card p-5 flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <div className="text-xs text-brand-blue font-medium">
                    {prj.serviceLine}
                  </div>
                  <div className="font-editorial text-lg font-medium text-brand-navy">
                    {prj.name}
                  </div>
                  <div className="text-xs text-brand-slate">
                    Owner: {prj.leadOwner} · Target: {prj.targetDate}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-brand-navy">
                    {prj.progressPercent}%
                  </span>
                  <StatusBadge status={prj.status} />
                </div>
              </div>
            ))
          )}
        </div>
      ) : null}

      {activeTab === "Meetings & Follow-ups" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3">
            <h2 className="font-editorial text-lg font-medium text-brand-navy">
              Meetings ({clientMeetings.length})
            </h2>
            {clientMeetings.length === 0 ? (
              <p className="text-xs text-brand-slate">
                No scheduled demo meetings for this client yet.
              </p>
            ) : (
              clientMeetings.map((m) => (
                <div key={m.id} className="rounded border border-brand-border bg-brand-ice p-3 text-xs space-y-1">
                  <div className="font-semibold text-brand-navy">{m.title}</div>
                  <div className="text-brand-slate">{m.dateTime} · {m.mode}</div>
                  <p className="text-brand-slate">{m.discussionNotes}</p>
                </div>
              ))
            )}
          </div>
          <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3">
            <h2 className="font-editorial text-lg font-medium text-brand-navy">
              Follow-ups ({clientFollowUps.length})
            </h2>
            {clientFollowUps.length === 0 ? (
              <p className="text-xs text-brand-slate">
                No pending demo follow-ups logged.
              </p>
            ) : (
              clientFollowUps.map((f) => (
                <div key={f.id} className="rounded border border-brand-border bg-brand-ice p-3 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="font-semibold text-brand-navy">{f.dueDate}</span>
                    <StatusBadge status={f.state} />
                  </div>
                  <p className="text-brand-slate">{f.notes}</p>
                </div>
              ))
            )}
          </div>
        </div>
      ) : null}

      {activeTab === "Proposals & Quotes" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-lg font-medium text-brand-navy">
                Proposals ({clientProposals.length})
              </h2>
              <Link href="/admin/proposals" className="text-xs text-brand-ink-blue hover:underline">
                Open Proposals
              </Link>
            </div>
            {clientProposals.length === 0 ? (
              <p className="text-xs text-brand-slate">No demo proposals attached yet.</p>
            ) : (
              clientProposals.map((p) => (
                <div key={p.id} className="rounded border border-brand-border bg-brand-ice p-3 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="font-semibold text-brand-navy">{p.title}</span>
                    <StatusBadge status={p.status} />
                  </div>
                  <p className="text-brand-slate">{p.summary}</p>
                </div>
              ))
            )}
          </div>
          <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-lg font-medium text-brand-navy">
                Quotations ({clientQuotes.length})
              </h2>
              <Link href="/admin/quotations" className="text-xs text-brand-ink-blue hover:underline">
                Open Quotation Builder
              </Link>
            </div>
            {clientQuotes.length === 0 ? (
              <p className="text-xs text-brand-slate">No demo quotations attached yet.</p>
            ) : (
              clientQuotes.map((q) => (
                <div key={q.id} className="rounded border border-brand-border bg-brand-ice p-3 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="font-semibold text-brand-navy">{q.quoteNumber}</span>
                    <StatusBadge status={q.status} />
                  </div>
                  <p className="text-brand-slate">Valid until {q.validUntil}</p>
                </div>
              ))
            )}
          </div>
        </div>
      ) : null}

      {activeTab === "Documents" ? (
        <div className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-lg font-medium text-brand-navy">
              Associated Vault Documents
            </h2>
            <Link href="/admin/documents" className="text-xs text-brand-ink-blue hover:underline">
              Open Document Vault
            </Link>
          </div>
          <div className="space-y-2">
            {clientDocs.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded border border-brand-border bg-brand-ice px-3.5 py-2.5 text-xs"
              >
                <div>
                  <span className="font-medium text-brand-navy">{doc.title}</span>{" "}
                  <span className="text-brand-slate">({doc.category} · {doc.version})</span>
                </div>
                <StatusBadge status={doc.accessLabel} />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {activeTab === "Internal Notes" ? (
        <form
          onSubmit={saveInternalNote}
          className="rounded-lg border border-amber-600/35 bg-brand-card p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              Internal Strategist Notes
            </h2>
            <InternalOnlyBadge />
          </div>
          <p className="text-xs text-brand-slate">
            Never included in client-facing presentations, proposals, or the Client Portal.
          </p>
          <textarea
            rows={4}
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            className="w-full rounded border border-brand-border bg-brand-white p-3 text-sm text-brand-navy"
          />
          <button type="submit" className="dw-btn-primary px-4 py-2 text-xs">
            <Plus className="h-3.5 w-3.5" />
            <span>Update Internal Note (UI Demo State)</span>
          </button>
        </form>
      ) : null}

      {activeTab === "Activity Timeline" ? (
        <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Chronological Client Timeline
          </h2>
          <div className="space-y-3">
            {client.activities.map((act) => (
              <div
                key={act.id}
                className="border-l-2 border-brand-blue pl-4 py-1 space-y-1"
              >
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-brand-navy">{act.date}</span>
                  <StatusBadge status={act.type} />
                  {act.internalOnly ? <InternalOnlyBadge /> : null}
                </div>
                <p className="text-sm text-brand-slate">{act.summary}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
