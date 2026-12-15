import React from "react";
import { MessageSquare } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

interface WhatsAppActionProps {
  message?: string;
  label?: string;
  variant?: "dark" | "light";
}

export function WhatsAppAction({
  message,
  label = "WhatsApp Enquiry",
  variant = "light",
}: WhatsAppActionProps) {
  const url = buildWhatsAppUrl(message);

  const baseClass =
    variant === "dark"
      ? "dw-btn-outline-dark px-5 py-3 text-sm"
      : "dw-btn-secondary px-5 py-3 text-sm";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={baseClass}
    >
      <MessageSquare className="h-4 w-4 text-brand-cyan" />
      <span>{label}</span>
    </a>
  );
}
