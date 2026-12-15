"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

interface LeadCaptureFormProps {
  defaultService?: string;
  sourcePage?: string;
  showBudget?: boolean;
  showWebsiteType?: boolean;
  showPreferredContact?: boolean;
  title?: string;
  subtitle?: string;
  submitLabel?: string;
}

const SERVICE_OPTIONS = [
  "Google Business Profile (GMB) Promotion",
  "Basic Website",
  "Professional Website",
  "E-commerce Website",
  "Website Development (Custom / Web App)",
  "Social Media Marketing",
  "Meta Ads",
  "Google Ads",
  "Google Shopping Ads",
  "Branding",
  "AI & Automation",
  "General Business Consultation",
];

const WEBSITE_TYPES = [
  "Basic Website (Up to 5 Pages)",
  "Professional Website (Up to 15 Pages)",
  "E-commerce Website",
  "Healthcare / Clinic Website",
  "Educational Website",
  "Real Estate Website",
  "Landing Page / Portfolio",
  "Custom Web Application / Dashboard / SaaS",
  "Website Redesign / Maintenance",
];

const BUDGET_OPTIONS = [
  "To be discussed after scoping",
  "Under ₹15,000",
  "₹15,000 – ₹35,000",
  "₹35,000 – ₹75,000",
  "₹75,000+",
];

const CONTACT_METHODS = ["Phone Call", "WhatsApp", "Email"];

export function LeadCaptureForm({
  defaultService = "General Business Consultation",
  sourcePage = "/contact",
  showBudget = false,
  showWebsiteType = false,
  showPreferredContact = true,
  title = "Request a Consultation",
  subtitle = "Share your business details and requirements so our team can respond accurately.",
  submitLabel = "Submit Enquiry",
}: LeadCaptureFormProps) {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceInterest, setServiceInterest] = useState(defaultService);
  const [websiteType, setWebsiteType] = useState(WEBSITE_TYPES[0]);
  const [budgetRange, setBudgetRange] = useState(BUDGET_OPTIONS[0]);
  const [preferredContactMethod, setPreferredContactMethod] = useState(
    CONTACT_METHODS[0]
  );
  const [projectRequirements, setProjectRequirements] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "unconfigured"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          businessName,
          phone,
          email,
          serviceInterest,
          websiteType: showWebsiteType ? websiteType : undefined,
          budgetRange: showBudget ? budgetRange : undefined,
          preferredContactMethod: showPreferredContact
            ? preferredContactMethod
            : undefined,
          projectRequirements,
          additionalInfo: showWebsiteType ? additionalInfo : undefined,
          companyWebsite,
          sourcePage,
        }),
      });

      const data = await response.json();

      if (response.status === 503 && data.configured === false) {
        setStatus("unconfigured");
        setFeedbackMessage(
          data.error ||
            "Enquiry submission backend is not configured yet. Please configure a backend integration before accepting live leads."
        );
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to submit your enquiry. Please check your details."
        );
      }

      setStatus("success");
      setFeedbackMessage(
        data.message || "Your enquiry has been submitted successfully."
      );
      setName("");
      setBusinessName("");
      setPhone("");
      setEmail("");
      setProjectRequirements("");
      setAdditionalInfo("");
    } catch (err) {
      setStatus("error");
      setFeedbackMessage(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while submitting the form."
      );
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-lg border border-brand-border bg-brand-card p-8 space-y-4">
        <div className="flex items-center gap-3 text-brand-blue">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <h3 className="font-editorial text-2xl font-medium text-brand-navy">
            Enquiry Submitted
          </h3>
        </div>
        <p className="text-sm text-brand-slate leading-relaxed">
          {feedbackMessage}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="dw-btn-primary px-5 py-2.5 text-sm"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-md border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-navy placeholder:text-brand-slate/70 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-brand-border bg-brand-card p-6 sm:p-8 space-y-5"
      noValidate={false}
    >
      <div className="space-y-1.5 border-b border-brand-border pb-4">
        <h3 className="font-editorial text-2xl font-medium text-brand-navy">
          {title}
        </h3>
        <p className="text-sm text-brand-slate">{subtitle}</p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`hp-${sourcePage}`}>Company Website</label>
        <input
          id={`hp-${sourcePage}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`name-${sourcePage}`}
            className="block text-sm font-medium text-brand-navy mb-1.5"
          >
            Full name *
          </label>
          <input
            id={`name-${sourcePage}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`business-${sourcePage}`}
            className="block text-sm font-medium text-brand-navy mb-1.5"
          >
            Business name
          </label>
          <input
            id={`business-${sourcePage}`}
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Company or organization"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`phone-${sourcePage}`}
            className="block text-sm font-medium text-brand-navy mb-1.5"
          >
            Phone number *
          </label>
          <input
            id={`phone-${sourcePage}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your contact number"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`email-${sourcePage}`}
            className="block text-sm font-medium text-brand-navy mb-1.5"
          >
            Email address *
          </label>
          <input
            id={`email-${sourcePage}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`service-${sourcePage}`}
            className="block text-sm font-medium text-brand-navy mb-1.5"
          >
            Service required *
          </label>
          <select
            id={`service-${sourcePage}`}
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className={inputClass}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {showPreferredContact && (
          <div>
            <label
              htmlFor={`contact-method-${sourcePage}`}
              className="block text-sm font-medium text-brand-navy mb-1.5"
            >
              Preferred contact method
            </label>
            <select
              id={`contact-method-${sourcePage}`}
              value={preferredContactMethod}
              onChange={(e) => setPreferredContactMethod(e.target.value)}
              className={inputClass}
            >
              {CONTACT_METHODS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        )}

        {showWebsiteType && (
          <div>
            <label
              htmlFor={`web-type-${sourcePage}`}
              className="block text-sm font-medium text-brand-navy mb-1.5"
            >
              Website type *
            </label>
            <select
              id={`web-type-${sourcePage}`}
              value={websiteType}
              onChange={(e) => setWebsiteType(e.target.value)}
              className={inputClass}
            >
              {WEBSITE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        )}

        {showBudget && (
          <div>
            <label
              htmlFor={`budget-${sourcePage}`}
              className="block text-sm font-medium text-brand-navy mb-1.5"
            >
              Approximate budget
            </label>
            <select
              id={`budget-${sourcePage}`}
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              className={inputClass}
            >
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label
          htmlFor={`requirements-${sourcePage}`}
          className="block text-sm font-medium text-brand-navy mb-1.5"
        >
          {showWebsiteType
            ? "Required pages, features & project requirements *"
            : "Message & project requirements *"}
        </label>
        <textarea
          id={`requirements-${sourcePage}`}
          required
          rows={4}
          value={projectRequirements}
          onChange={(e) => setProjectRequirements(e.target.value)}
          placeholder="Describe your business goals, required deliverables, or questions..."
          className={inputClass}
        />
      </div>

      {showWebsiteType && (
        <div>
          <label
            htmlFor={`additional-${sourcePage}`}
            className="block text-sm font-medium text-brand-navy mb-1.5"
          >
            Additional information (optional)
          </label>
          <input
            id={`additional-${sourcePage}`}
            type="text"
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
            placeholder="Reference sites, domain availability, or preferred timeline"
            className={inputClass}
          />
        </div>
      )}

      {(status === "error" || status === "unconfigured") && (
        <div
          role="alert"
          className="rounded-md border border-brand-blue bg-brand-ice p-3.5 flex items-start gap-2.5 text-sm text-brand-navy"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-brand-blue" />
          <p>{feedbackMessage}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="dw-btn-primary w-full sm:w-auto px-6 py-3 text-sm"
      >
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>{status === "submitting" ? "Submitting..." : submitLabel}</span>
      </button>
    </form>
  );
}
