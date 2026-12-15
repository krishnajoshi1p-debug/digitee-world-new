import React, { Suspense } from "react";
import { INITIAL_CLIENTS } from "@/lib/ecosystem-mock";
import { ClientDetailWorkspace } from "@/components/admin/ClientDetailWorkspace";

export function generateStaticParams() {
  return INITIAL_CLIENTS.map((c) => ({ id: c.id }));
}

export default function AdminClientProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-sm text-brand-slate">
          Loading client profile workspace...
        </div>
      }
    >
      <ClientDetailWorkspace />
    </Suspense>
  );
}
