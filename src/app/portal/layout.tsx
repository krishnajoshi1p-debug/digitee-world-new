import type { Metadata } from "next";
import React from "react";
import { EcosystemProvider } from "@/components/ecosystem/EcosystemContext";

export const metadata: Metadata = {
  title: {
    default: "Client Portal | DIGITEE WORLD",
    template: "%s | Client Portal · DIGITEE WORLD",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function ClientPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <EcosystemProvider>{children}</EcosystemProvider>;
}
