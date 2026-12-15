"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/data";
import { PortfolioMockupPreview } from "@/components/PortfolioMockupPreview";

const PORTFOLIO_CATEGORIES = [
  "All",
  "Website Development",
  "E-commerce",
  "Social Media Marketing",
  "Branding",
  "Google Business Profile",
  "Digital Advertising",
  "Creative Design",
  "Video Production",
];

export function PortfolioFilterGrid() {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === selected);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {PORTFOLIO_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
              selected === cat
                ? "bg-brand-blue text-white"
                : "bg-brand-card border border-brand-border text-brand-navy hover:border-brand-blue"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-brand-border bg-brand-card p-8 text-center space-y-2">
          <p className="font-editorial text-xl font-medium text-brand-navy">
            {selected} showcases pending verified client assets
          </p>
          <p className="text-sm text-brand-slate max-w-lg mx-auto">
            We do not fabricate client projects. Genuine {selected} projects
            will be published here once approved by the Project Owner.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group rounded-lg border border-brand-border bg-brand-card p-5 flex flex-col justify-between gap-4 hover:border-brand-blue transition-colors"
            >
              <div className="space-y-4">
                <PortfolioMockupPreview project={project} compact />
                <div className="space-y-1.5">
                  <div className="text-xs font-medium text-brand-blue">
                    {project.label} · {project.industry}
                  </div>
                  <h2 className="font-editorial text-xl font-medium text-brand-navy group-hover:text-brand-blue transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-sm text-brand-slate line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-brand-border flex items-center justify-between text-xs font-medium text-brand-navy">
                <span>{project.category}</span>
                <span className="inline-flex items-center gap-1 text-brand-blue">
                  Inspect Details <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
