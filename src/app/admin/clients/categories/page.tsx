"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Search, Tags } from "lucide-react";
import { useEcosystem } from "@/components/ecosystem/EcosystemContext";
import { DemoModeBanner } from "@/components/admin/AdminUi";

export default function AdminClientCategoriesPage() {
  const { categories, clients, addCategory } = useEcosystem();
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCity, setNewCity] = useState("Kota & Indore");

  const filtered = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase().trim()) ||
      c.description.toLowerCase().includes(search.toLowerCase().trim())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addCategory({
      name: newName.trim(),
      description: newDesc.trim() || "Custom frontend category (Demo)",
      targetCityFocus: newCity.trim() || "Kota, Rajasthan",
    });
    setNewName("");
    setNewDesc("");
  };

  return (
    <div className="space-y-6">
      <DemoModeBanner
        title="Industry Categories Directory (15+ Business Sectors)"
        detail="Organize clients by industry vertical across Kota, Indore, and pan-India. New categories save to temporary browser state only."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Search & Grid */}
        <div className="lg:col-span-8 space-y-4">
          <div className="relative">
            <Search className="h-4 w-4 text-brand-slate absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search business categories (e.g. Jewellery, Clinics, Solar & EV)..."
              aria-label="Search industry categories"
              className="w-full rounded-md border border-brand-border bg-brand-card pl-9 pr-3 py-2.5 text-sm text-brand-navy"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map((cat) => {
              const count = clients.filter((c) => c.category === cat.name).length;
              return (
                <div
                  key={cat.id}
                  className="rounded-lg border border-brand-border bg-brand-card p-5 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
                        <Tags className="h-3.5 w-3.5" />
                        <span>{cat.targetCityFocus}</span>
                      </span>
                      <span className="text-xs font-medium text-brand-slate">
                        {count} {count === 1 ? "client" : "clients"}
                      </span>
                    </div>
                    <h2 className="font-editorial text-xl font-medium text-brand-navy">
                      {cat.name}
                    </h2>
                    <p className="text-xs text-brand-slate leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <Link
                    href="/admin/clients"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-ink-blue hover:underline pt-1"
                  >
                    <span>Open Clients Table</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Add Category Form */}
        <form
          onSubmit={handleCreate}
          className="lg:col-span-4 rounded-lg border border-brand-border bg-brand-card p-5 space-y-4"
        >
          <div className="flex items-center gap-2 text-brand-blue">
            <Plus className="h-4 w-4" />
            <h2 className="font-editorial text-lg font-medium text-brand-navy">
              Add Industry Category (Demo)
            </h2>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Category Name *
            </label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Coaching & EdTech"
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Short Description
            </label>
            <textarea
              rows={3}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Typical businesses & services..."
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-brand-navy">
              Target Region
            </label>
            <input
              type="text"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
              className="w-full rounded border border-brand-border bg-brand-white px-3 py-2 text-xs text-brand-navy"
            />
          </div>
          <button type="submit" className="dw-btn-primary w-full py-2.5 text-xs">
            Add Category to UI State
          </button>
        </form>
      </div>
    </div>
  );
}
