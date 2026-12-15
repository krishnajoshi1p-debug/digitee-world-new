import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function ServiceBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-brand-slate">
        <li>
          <Link href="/" className="hover:text-brand-blue transition-colors">
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 text-brand-slate" />
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-brand-blue transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className="font-medium text-brand-navy"
                aria-current="page"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
