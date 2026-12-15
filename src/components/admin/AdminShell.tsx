"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  ChevronRight,
  Database,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  IndianRupee,
  LayoutDashboard,
  Layers,
  ListChecks,
  Menu,
  Package,
  PhoneCall,
  Presentation,
  Search,
  Settings,
  ShieldAlert,
  Tags,
  TrendingUp,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "../BrandLogo";
import { ThemeToggleButton } from "../ThemeToggleButton";
import { useEcosystem } from "../ecosystem/EcosystemContext";
import type { AdminRoleName } from "@/lib/ecosystem-types";

interface NavGroup {
  group: string;
  items: { label: string; href: string; icon: React.ComponentType<{ className?: string }> }[];
}

const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    group: "Overview",
    items: [
      { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
      { label: "Reports & Analytics", href: "/admin/reports", icon: BarChart3 },
    ],
  },
  {
    group: "Client Database",
    items: [
      { label: "All Clients (Excel)", href: "/admin/clients", icon: Database },
      { label: "Industry Categories", href: "/admin/clients/categories", icon: Tags },
    ],
  },
  {
    group: "CRM Pipeline",
    items: [
      { label: "Leads", href: "/admin/leads", icon: PhoneCall },
      { label: "Follow-ups", href: "/admin/follow-ups", icon: ListChecks },
      { label: "Meetings", href: "/admin/meetings", icon: Calendar },
      { label: "Deals", href: "/admin/deals", icon: TrendingUp },
    ],
  },
  {
    group: "Services & Pricing",
    items: [
      { label: "Services Catalog", href: "/admin/services", icon: Layers },
      { label: "Service Features", href: "/admin/service-features", icon: ListChecks },
      { label: "Packages", href: "/admin/packages", icon: Package },
      { label: "Pricing Controls", href: "/admin/pricing", icon: IndianRupee },
    ],
  },
  {
    group: "Sales Docs & PPT",
    items: [
      { label: "PPT Builder", href: "/admin/presentations", icon: Presentation },
      { label: "Proposals", href: "/admin/proposals", icon: FileText },
      { label: "Quotations", href: "/admin/quotations", icon: FileSpreadsheet },
    ],
  },
  {
    group: "Delivery & Team",
    items: [
      { label: "Projects", href: "/admin/projects", icon: Briefcase },
      { label: "Task Board", href: "/admin/tasks", icon: ListChecks },
      { label: "Team Overview", href: "/admin/team", icon: Users },
      { label: "Employees & Roles", href: "/admin/employees", icon: UserCheck },
    ],
  },
  {
    group: "Vault & Admin",
    items: [
      { label: "Document Vault", href: "/admin/documents", icon: FolderOpen },
      { label: "Company Profile", href: "/admin/company-profile", icon: Building2 },
      { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];

const ROLES: AdminRoleName[] = [
  "Super Admin",
  "Sales Manager",
  "Sales Executive",
  "Content Manager",
  "Project Manager",
];

function getBreadcrumbTrail(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  return parts.map((part, idx) => ({
    label: part.replace(/-/g, " "),
    href: `/${parts.slice(0, idx + 1).join("/")}`,
  }));
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/admin/dashboard";
  const { rolePreview, setRolePreview, followUps } = useEcosystem();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quickJump, setQuickJump] = useState("");

  const crumbs = getBreadcrumbTrail(pathname);
  const flatItems = ADMIN_NAV_GROUPS.flatMap((g) => g.items);
  const currentItem =
    flatItems.find((i) => pathname === i.href) ||
    flatItems.find((i) => i.href !== "/admin/clients" && pathname.startsWith(i.href)) ||
    (pathname.startsWith("/admin/clients/") ? { label: "Client Profile" } : { label: "Admin Console" });

  const filteredGroups = quickJump.trim()
    ? ADMIN_NAV_GROUPS.map((g) => ({
        ...g,
        items: g.items.filter((it) =>
          it.label.toLowerCase().includes(quickJump.toLowerCase())
        ),
      })).filter((g) => g.items.length > 0)
    : ADMIN_NAV_GROUPS;

  const overdueCount = followUps.filter((f) => f.state === "Overdue").length;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-brand-band text-brand-on-dark border-r border-brand-border-dark">
      <div className="p-4 border-b border-brand-border-dark flex items-center justify-between gap-2">
        <BrandLogo inverted />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded text-brand-on-dark hover:text-white"
          aria-label="Close admin sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Sidebar Quick Filter */}
      <div className="p-3 border-b border-brand-border-dark">
        <div className="relative">
          <Search className="h-3.5 w-3.5 text-brand-on-dark/60 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={quickJump}
            onChange={(e) => setQuickJump(e.target.value)}
            placeholder="Filter modules..."
            aria-label="Filter admin modules"
            className="w-full rounded border border-brand-border-dark bg-white/5 pl-8 pr-2.5 py-1.5 text-xs text-white placeholder:text-brand-on-dark/60 focus:border-brand-cyan focus:outline-none"
          />
        </div>
      </div>

      {/* Groups */}
      <nav aria-label="Admin Portal Navigation" className="flex-1 overflow-y-auto p-3 space-y-5">
        {filteredGroups.map((group) => (
          <div key={group.group} className="space-y-1">
            <div className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-brand-on-dark/60">
              {group.group}
            </div>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active =
                pathname === item.href ||
                (item.href !== "/admin/clients" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "bg-brand-blue text-white"
                      : "text-brand-on-dark hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* External Ecosystem Switches */}
      <div className="p-3 border-t border-brand-border-dark space-y-1.5 text-xs">
        <div className="px-2 text-[10px] font-semibold uppercase tracking-wider text-brand-on-dark/60">
          Ecosystem Switcher
        </div>
        <Link
          href="/presentations"
          className="flex items-center justify-between rounded px-2.5 py-1.5 text-brand-on-dark hover:bg-white/10 hover:text-white"
        >
          <span>Presentation Portal</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/portal"
          className="flex items-center justify-between rounded px-2.5 py-1.5 text-brand-on-dark hover:bg-white/10 hover:text-white"
        >
          <span>Client Portal</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/"
          className="flex items-center justify-between rounded px-2.5 py-1.5 text-brand-cyan hover:bg-white/10"
        >
          <span>Public Website</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-brand-ice text-brand-navy">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 max-w-[85vw] h-full shadow-2xl">{sidebarContent}</div>
          <div
            className="flex-1 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
      ) : null}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Workspace Header */}
        <header className="sticky top-0 z-30 bg-brand-white border-b border-brand-border px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded border border-brand-border text-brand-navy"
                aria-label="Open admin menu"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <nav
                  aria-label="Breadcrumb"
                  className="hidden sm:flex items-center gap-1 text-[11px] text-brand-slate capitalize"
                >
                  {crumbs.map((c, idx) => (
                    <React.Fragment key={c.href}>
                      {idx > 0 ? <ChevronRight className="h-3 w-3" /> : null}
                      <Link href={c.href} className="hover:text-brand-ink-blue">
                        {c.label}
                      </Link>
                    </React.Fragment>
                  ))}
                </nav>
                <h1 className="font-editorial text-lg sm:text-xl font-medium text-brand-navy truncate">
                  {currentItem.label}
                </h1>
              </div>
            </div>

            {/* Right Utility Bar */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Role UI Switcher */}
              <div className="hidden md:flex items-center gap-1.5 rounded border border-brand-border bg-brand-ice px-2.5 py-1 text-xs">
                <ShieldAlert className="h-3.5 w-3.5 text-brand-blue" />
                <label htmlFor="role-preview-select" className="text-brand-slate">
                  UI Role:
                </label>
                <select
                  id="role-preview-select"
                  value={rolePreview}
                  onChange={(e) => setRolePreview(e.target.value as AdminRoleName)}
                  className="bg-transparent font-medium text-brand-navy focus:outline-none cursor-pointer"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r} className="bg-brand-white text-brand-navy">
                      {r}
                    </option>
                  ))}
                </select>
                <ChevronDown className="h-3 w-3 text-brand-slate pointer-events-none" />
              </div>

              {/* Notifications Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((v) => !v)}
                  aria-label="Workspace demo notifications"
                  className="relative p-2 rounded border border-brand-border bg-brand-card text-brand-navy hover:border-brand-blue cursor-pointer"
                >
                  <Bell className="h-4 w-4" />
                  {overdueCount > 0 ? (
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-brand-blue text-[10px] font-semibold text-white flex items-center justify-center">
                      {overdueCount}
                    </span>
                  ) : null}
                </button>
                {notifOpen ? (
                  <div className="absolute right-0 mt-2 w-72 rounded-lg border border-brand-border bg-brand-card p-3 shadow-lg z-40 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-brand-navy">
                      <span>Demo Alerts</span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-brand-slate hover:text-brand-navy"
                      >
                        Close
                      </button>
                    </div>
                    <p className="text-xs text-brand-slate leading-relaxed">
                      • {overdueCount} overdue demo follow-up item in CRM.
                    </p>
                    <p className="text-xs text-brand-slate leading-relaxed">
                      • Auth &amp; live server notifications are pending Backend Phase.
                    </p>
                  </div>
                ) : null}
              </div>

              <ThemeToggleButton />
            </div>
          </div>
        </header>

        {/* Page Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
