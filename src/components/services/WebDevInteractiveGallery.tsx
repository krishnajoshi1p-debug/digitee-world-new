"use client";

import React, { useState } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";

const DEMO_PREVIEWS = [
  {
    id: "clinic-demo",
    title: "Healthcare Clinic Portal (Demonstration)",
    type: "Healthcare Website",
    headline: "Clear specialist schedules and mobile appointment requests.",
    blocks: [
      "Department & doctor directory",
      "WhatsApp & call access",
      "Location map & timings",
    ],
  },
  {
    id: "edu-demo",
    title: "Educational Institute Portal (Demonstration)",
    type: "Educational Website",
    headline: "Course structures, batch information, and admission enquiry form.",
    blocks: [
      "Course & faculty overview",
      "Inquiry & counselling intake",
      "Student update announcements",
    ],
  },
  {
    id: "ecom-demo",
    title: "Retail E-commerce Storefront (Demonstration)",
    type: "E-commerce Website",
    headline: "Structured product catalog, cart checkout, and order dashboard.",
    blocks: [
      "Product categories & search",
      "Cart, coupons & payment flow",
      "Order & inventory admin",
    ],
  },
];

export function WebDevInteractiveGallery() {
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );
  const [selectedId, setSelectedId] = useState(DEMO_PREVIEWS[0].id);

  const selected =
    DEMO_PREVIEWS.find((item) => item.id === selectedId) || DEMO_PREVIEWS[0];

  const widthClass =
    viewport === "mobile"
      ? "max-w-[340px]"
      : viewport === "tablet"
      ? "max-w-[560px]"
      : "max-w-full";

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-brand-blue">
            Demonstration Mockups (Real client screenshots will be added once supplied)
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-brand-navy">
            Desktop, Tablet &amp; Mobile Preview Gallery
          </h2>
        </div>

        <div className="inline-flex rounded-md border border-brand-border bg-brand-card p-1">
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
              viewport === "desktop"
                ? "bg-brand-blue text-white"
                : "text-brand-slate hover:text-brand-navy"
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setViewport("tablet")}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
              viewport === "tablet"
                ? "bg-brand-blue text-white"
                : "text-brand-slate hover:text-brand-navy"
            }`}
          >
            <Tablet className="h-3.5 w-3.5" />
            Tablet
          </button>
          <button
            type="button"
            onClick={() => setViewport("mobile")}
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
              viewport === "mobile"
                ? "bg-brand-blue text-white"
                : "text-brand-slate hover:text-brand-navy"
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            Mobile
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-3">
          {DEMO_PREVIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`w-full text-left rounded-md border p-4 transition-colors ${
                selected.id === item.id
                  ? "border-brand-blue bg-brand-card"
                  : "border-brand-border bg-brand-card/75 hover:border-brand-blue"
              }`}
            >
              <div className="text-xs font-medium text-brand-blue">
                {item.type}
              </div>
              <div className="font-editorial text-lg font-medium text-brand-navy mt-1">
                {item.title}
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-8 flex justify-center">
          <div
            className={`w-full ${widthClass} rounded-lg border border-brand-border bg-brand-card p-5 transition-all duration-200`}
          >
            <div className="flex items-center justify-between border-b border-brand-border pb-3 mb-5 text-xs text-brand-slate">
              <span>{selected.type}</span>
              <span className="uppercase text-brand-blue font-medium">
                {viewport} viewport
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="font-editorial text-2xl font-medium text-brand-navy">
                {selected.headline}
              </h3>
              <div
                className={`grid gap-3 ${
                  viewport === "mobile" ? "grid-cols-1" : "grid-cols-3"
                }`}
              >
                {selected.blocks.map((b) => (
                  <div
                    key={b}
                    className="rounded border border-brand-border bg-brand-ice p-4 text-xs font-medium text-brand-navy"
                  >
                    {b}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
