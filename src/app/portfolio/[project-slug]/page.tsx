import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/data";
import { PortfolioMockupPreview } from "@/components/PortfolioMockupPreview";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    "project-slug": project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ "project-slug": string }>;
}): Promise<Metadata> {
  const { "project-slug": slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/portfolio/${project.slug}` },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ "project-slug": string }>;
}) {
  const { "project-slug": slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-brand-white py-14 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <ServiceBreadcrumbs
          items={[
            { label: "Portfolio", href: "/portfolio" },
            { label: project.title },
          ]}
        />

        <div className="space-y-4 border-b border-brand-border pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-medium text-brand-blue">
              {project.category}
            </span>
            <span className="text-brand-slate">·</span>
            <span className="font-medium text-brand-navy">{project.label}</span>
            <span className="text-brand-slate">·</span>
            <span className="text-brand-slate">{project.industry}</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-brand-navy leading-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-brand-slate leading-relaxed">
            {project.summary}
          </p>
        </div>

        <PortfolioMockupPreview project={project} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              Background &amp; Requirements
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              {project.background} {project.requirements}
            </p>
          </div>
          <div className="rounded-lg border border-brand-border bg-brand-ice p-6 space-y-2">
            <h2 className="font-editorial text-xl font-medium text-brand-navy">
              Objectives &amp; Strategy
            </h2>
            <p className="text-sm text-brand-slate leading-relaxed">
              {project.objectives} {project.strategy}
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-4">
          <h2 className="font-editorial text-xl font-medium text-brand-navy">
            Deliverables Included
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-brand-navy"
              >
                <Check className="h-4 w-4 shrink-0 text-brand-blue mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {project.isDemo && (
            <p className="text-xs text-brand-slate pt-2 border-t border-brand-border">
              Demonstration Note: No client results or performance numbers are
              displayed because this is an illustrative demonstration project.
            </p>
          )}
        </div>

        <div className="rounded-lg border border-brand-border-dark bg-brand-band p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-editorial text-2xl font-medium">
              Interested in a similar system?
            </h2>
            <p className="text-sm text-brand-on-dark">
              Explore the related service or request a consultation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={project.serviceRoute}
              className="dw-btn-outline-dark px-4 py-2.5 text-sm"
            >
              View Related Service
            </Link>
            <Link
              href="/contact"
              className="dw-btn-primary px-5 py-2.5 text-sm"
            >
              <span>Get Free Consultation</span>
              <ArrowRight className="dw-btn-arrow h-4 w-4" />
            </Link>
          </div>
        </div>

        <Link
          href="/portfolio"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-slate hover:text-brand-blue"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    </div>
  );
}
