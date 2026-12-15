"use client";

import React, { useState } from "react";
import { LayoutGrid, List, Plus } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner, StatusBadge } from "@/components/admin/AdminUi";
import type { PriorityLevel, TaskStatus } from "@/lib/ecosystem-types";

const TASK_STATUSES: TaskStatus[] = [
  "To do",
  "In progress",
  "Review",
  "Completed",
];

export default function AdminTasksPage() {
  const { tasks, projects, employees, addTask, updateTaskStatus } =
    useEcosystem();
  const [view, setView] = useState<"Board" | "Table">("Board");
  const [priorityFilter, setPriorityFilter] = useState<string>("All");
  const [title, setTitle] = useState("");
  const [projectId, setProjectId] = useState(projects[0]?.id || "prj-01");
  const [assignee, setAssignee] = useState(
    employees[0]?.name || "Chanchal Singh"
  );
  const [priority, setPriority] = useState<PriorityLevel>("Medium");

  const filtered = tasks.filter(
    (t) => priorityFilter === "All" || t.priority === priorityFilter
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const prj = projects.find((p) => p.id === projectId);
    addTask({
      title: title.trim(),
      projectId,
      projectName: prj?.name || "Sample Project",
      assignee,
      dueDate: "2026-12-26",
      priority,
      status: "To do",
    });
    setTitle("");
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Task Management Board & Table (Demo UI)"
        detail="Switch between Kanban Board and Table views, filter by priority, and move tasks across To do, In progress, Review, and Completed."
      />

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["All", "Low", "Medium", "High", "Urgent"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriorityFilter(p)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                priorityFilter === p
                  ? "bg-brand-blue text-white"
                  : "border border-brand-border bg-brand-card text-brand-navy"
              }`}
            >
              {p === "All" ? "All Priorities" : p}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setView("Board")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
              view === "Board"
                ? "bg-brand-navy text-white"
                : "border border-brand-border bg-brand-card text-brand-navy"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Board</span>
          </button>
          <button
            type="button"
            onClick={() => setView("Table")}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
              view === "Table"
                ? "bg-brand-navy text-white"
                : "border border-brand-border bg-brand-card text-brand-navy"
            }`}
          >
            <List className="h-3.5 w-3.5" />
            <span>Table</span>
          </button>
        </div>
      </div>

      {/* Add Task Inline Bar */}
      <form
        onSubmit={handleAdd}
        className="rounded-lg border border-brand-border bg-brand-card p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
      >
        <input
          type="text"
          required
          placeholder="Add deliverable task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="sm:col-span-4 rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
        />
        <select
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          aria-label="Project"
          className="sm:col-span-3 rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
        >
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <select
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          aria-label="Assignee"
          className="sm:col-span-2 rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
        >
          {employees.map((e) => (
            <option key={e.id} value={e.name}>
              {e.name}
            </option>
          ))}
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as PriorityLevel)}
          aria-label="Priority"
          className="sm:col-span-1 rounded border border-brand-border bg-brand-white px-2 py-2 text-xs text-brand-navy"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent</option>
        </select>
        <button
          type="submit"
          className="sm:col-span-2 dw-btn-primary py-2 text-xs"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Task</span>
        </button>
      </form>

      {view === "Board" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TASK_STATUSES.map((col) => {
            const colTasks = filtered.filter((t) => t.status === col);
            return (
              <div
                key={col}
                className="rounded-lg border border-brand-border bg-brand-card p-4 space-y-3"
              >
                <div className="flex items-center justify-between border-b border-brand-border pb-2">
                  <h2 className="font-editorial text-base font-medium text-brand-navy">
                    {col}
                  </h2>
                  <span className="text-xs font-semibold text-brand-blue">
                    {colTasks.length}
                  </span>
                </div>

                {colTasks.map((t) => (
                  <div
                    key={t.id}
                    className="rounded border border-brand-border bg-brand-ice p-3 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <StatusBadge status={t.priority} />
                      <span className="text-[11px] text-brand-slate">
                        Due {t.dueDate}
                      </span>
                    </div>
                    <div className="font-medium text-brand-navy">{t.title}</div>
                    <div className="text-[11px] text-brand-slate">
                      {t.assignee}
                    </div>
                    <select
                      aria-label={`Change task status for ${t.title}`}
                      value={t.status}
                      onChange={(e) =>
                        updateTaskStatus(t.id, e.target.value as TaskStatus)
                      }
                      className="w-full rounded border border-brand-border bg-brand-white px-2 py-1 text-[11px] text-brand-navy"
                    >
                      {TASK_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-lg border border-brand-border bg-brand-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[700px]">
              <thead className="bg-brand-ice border-b border-brand-border text-brand-navy">
                <tr>
                  <th className="px-4 py-3 font-semibold">Task</th>
                  <th className="px-4 py-3 font-semibold">Project</th>
                  <th className="px-4 py-3 font-semibold">Assignee</th>
                  <th className="px-4 py-3 font-semibold">Priority</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {filtered.map((t) => (
                  <tr key={t.id}>
                    <td className="px-4 py-3 font-medium text-brand-navy">
                      {t.title}
                    </td>
                    <td className="px-4 py-3 text-brand-slate">{t.projectName}</td>
                    <td className="px-4 py-3 text-brand-navy">{t.assignee}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={t.priority} />
                    </td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Update status for ${t.title}`}
                        value={t.status}
                        onChange={(e) =>
                          updateTaskStatus(t.id, e.target.value as TaskStatus)
                        }
                        className="rounded border border-brand-border bg-brand-white px-2 py-1 text-xs text-brand-navy"
                      >
                        {TASK_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
