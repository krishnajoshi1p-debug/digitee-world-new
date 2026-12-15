import React from "react";
import Image from "next/image";
import { PortfolioProject } from "@/lib/data";

export function PortfolioMockupPreview({
  project,
  compact = false,
}: {
  project: PortfolioProject;
  compact?: boolean;
}) {
  return (
    <div className="w-full rounded-md border border-brand-border bg-brand-card overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 text-xs text-brand-slate border-b border-brand-border">
        <span className="font-medium text-brand-navy">{project.category}</span>
        <span>{project.label}</span>
      </div>

      <div
        className={`relative w-full overflow-hidden bg-brand-ice ${
          compact ? "aspect-[16/10]" : "aspect-[16/9]"
        }`}
      >
        <Image
          src={project.imagePath}
          alt={project.imageAlt}
          fill
          sizes={compact ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 1024px) 100vw, 960px"}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="px-3.5 py-2 text-[11px] text-brand-slate border-t border-brand-border">
        Industry: {project.industry}
      </div>
    </div>
  );
}
