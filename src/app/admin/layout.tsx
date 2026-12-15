import type { Metadata } from "next";
import React from "react";
import { EcosystemProvider } from "@/components/ecosystem/EcosystemContext";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: {
    default: "Admin Console | DIGITEE WORLD",
    template: "%s | Admin Console · DIGITEE WORLD",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <EcosystemProvider>
      <AdminShell>{children}</AdminShell>
    </EcosystemProvider>
  );
}
