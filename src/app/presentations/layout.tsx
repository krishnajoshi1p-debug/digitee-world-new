import type { Metadata } from "next";
import React from "react";
import { EcosystemProvider } from "@/components/ecosystem/EcosystemContext";

export const metadata: Metadata = {
  title: {
    default: "Presentation Portal | DIGITEE WORLD",
    template: "%s | Presentation Portal · DIGITEE WORLD",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function PresentationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <EcosystemProvider>{children}</EcosystemProvider>;
}
