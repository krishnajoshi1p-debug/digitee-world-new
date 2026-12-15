"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { LeadCaptureForm } from "./LeadCaptureForm";

export function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") || searchParams.get("package");
  const defaultService = serviceParam || "General Business Consultation";

  return (
    <LeadCaptureForm
      key={defaultService}
      defaultService={defaultService}
      sourcePage="/contact"
      showBudget
      title="Get Your Free Consultation"
      subtitle="Share your business details and requirements. Our Kota & Indore team responds during business hours (Mon – Sat, 10 AM – 7 PM)."
      submitLabel="Submit Consultation Request"
    />
  );
}
