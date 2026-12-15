import React, { Suspense } from "react";
import { INITIAL_PRESENTATIONS } from "@/lib/ecosystem-mock";
import { PresentationShareViewer } from "@/components/presentations/PresentationShareViewer";

export function generateStaticParams() {
  return INITIAL_PRESENTATIONS.map((p) => ({ shareId: p.shareId }));
}

export default function PresentationSharePage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-sm text-brand-slate">
          Loading presentation portal...
        </div>
      }
    >
      <PresentationShareViewer />
    </Suspense>
  );
}
