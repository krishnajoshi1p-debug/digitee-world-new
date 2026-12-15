"use client";

import React, { useState } from "react";
import { MapPin, Navigation, Phone, Search, Star } from "lucide-react";

const DEMO_LOCATIONS = [
  {
    id: "clinic",
    name: "Sample Healthcare Clinic (Demo)",
    area: "Kota, Rajasthan",
    category: "Medical Clinic · Local Search Demo",
    hours: "Open · Sample Schedule",
    x: "28%",
    y: "36%",
    pinColor: "#1A73E8",
  },
  {
    id: "cafe",
    name: "Sample Cafe & Dining (Demo)",
    area: "Kota, Rajasthan",
    category: "Cafe · Local Discovery Demo",
    hours: "Open · Sample Schedule",
    x: "64%",
    y: "44%",
    pinColor: "#D93025",
  },
  {
    id: "institute",
    name: "Sample Learning Center (Demo)",
    area: "Kota, Rajasthan",
    category: "Educational Institute · Demo",
    hours: "Open · Sample Schedule",
    x: "48%",
    y: "70%",
    pinColor: "#1E8E3E",
  },
];

const DEMO_VISIBILITY_DATA = {
  "Discovery Views (Demo)": [
    { period: "Month 1", index: 35, stage: "NAP & Audit" },
    { period: "Month 2", index: 48, stage: "Categories" },
    { period: "Month 3", index: 62, stage: "Weekly Posts" },
    { period: "Month 4", index: 74, stage: "Active Profile" },
  ],
  "Direction Actions (Demo)": [
    { period: "Month 1", index: 22, stage: "Pin Accuracy" },
    { period: "Month 2", index: 38, stage: "Photos Added" },
    { period: "Month 3", index: 51, stage: "Services" },
    { period: "Month 4", index: 65, stage: "Consistent" },
  ],
  "Call & Website Clicks (Demo)": [
    { period: "Month 1", index: 28, stage: "Baseline" },
    { period: "Month 2", index: 42, stage: "Description" },
    { period: "Month 3", index: 56, stage: "Q&A + Posts" },
    { period: "Month 4", index: 70, stage: "Reviewed" },
  ],
};

type MetricTab = keyof typeof DEMO_VISIBILITY_DATA;

export function GbpInteractiveTools() {
  const [selectedPinId, setSelectedPinId] = useState("clinic");
  const [metricTab, setMetricTab] = useState<MetricTab>("Discovery Views (Demo)");

  const activePin =
    DEMO_LOCATIONS.find((l) => l.id === selectedPinId) || DEMO_LOCATIONS[0];

  return (
    <div className="space-y-12">
      {/* Interactive Local Map Demonstration */}
      <div className="rounded-lg border border-brand-border bg-brand-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border pb-3">
          <div className="flex items-center gap-2 text-xs text-brand-slate">
            <Search className="h-4 w-4 text-brand-blue" />
            <span>Illustrative Search &amp; Maps Listing Preview (Demo)</span>
          </div>
          <span className="text-xs font-medium text-brand-blue">
            Demo Data Only
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Stylized Map Grid */}
          <div className="lg:col-span-7 relative h-64 rounded-md border border-brand-border bg-brand-ice overflow-hidden">
            <svg
              viewBox="0 0 400 240"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                d="M0 75 Q160 90 400 55"
                stroke="#FFFFFF"
                strokeWidth="10"
                fill="none"
              />
              <path
                d="M0 165 Q200 135 400 185"
                stroke="#FFFFFF"
                strokeWidth="9"
                fill="none"
              />
              <path
                d="M120 0 L140 240"
                stroke="#FFFFFF"
                strokeWidth="9"
                fill="none"
              />
              <path
                d="M270 0 L248 240"
                stroke="#FFFFFF"
                strokeWidth="10"
                fill="none"
              />
            </svg>

            {DEMO_LOCATIONS.map((pin) => {
              const isSelected = pin.id === activePin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setSelectedPinId(pin.id)}
                  style={{ left: pin.x, top: pin.y }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium bg-brand-card shadow-sm transition-colors ${
                    isSelected
                      ? "border-brand-blue text-brand-navy z-20"
                      : "border-brand-border text-brand-slate z-10 hover:border-brand-blue"
                  }`}
                >
                  <MapPin
                    className="h-3.5 w-3.5"
                    style={{ color: pin.pinColor }}
                  />
                  <span>{pin.id}</span>
                </button>
              );
            })}

            <div className="absolute bottom-2.5 left-2.5 rounded bg-brand-card px-2.5 py-1 text-[11px] text-brand-slate border border-brand-border">
              Select a demo pin to inspect listing details
            </div>
          </div>

          {/* Listing Card */}
          <div className="lg:col-span-5 rounded-md border border-brand-border bg-brand-ice p-5 space-y-4">
            <div className="space-y-1">
              <h3 className="font-editorial text-xl font-medium text-brand-navy">
                {activePin.name}
              </h3>
              <p className="text-xs text-brand-slate">{activePin.category}</p>
            </div>

            <div className="flex items-center gap-2 text-xs text-brand-slate">
              <Star className="h-4 w-4 text-[#F9AB00] fill-[#F9AB00]" />
              <span>Sample Review Display (No invented ratings)</span>
            </div>

            <p className="text-xs text-brand-blue font-medium">
              {activePin.hours}
            </p>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <span className="inline-flex items-center justify-center gap-1.5 rounded border border-brand-border bg-brand-card py-2 text-xs font-medium text-brand-navy">
                <Navigation className="h-3.5 w-3.5 text-[#1A73E8]" />
                Directions
              </span>
              <span className="inline-flex items-center justify-center gap-1.5 rounded border border-brand-border bg-brand-card py-2 text-xs font-medium text-brand-navy">
                <Phone className="h-3.5 w-3.5 text-[#1E8E3E]" />
                Call
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Demonstration Visibility Dashboard */}
      <div
        id="local-dashboard"
        className="scroll-mt-24 rounded-lg border border-brand-border bg-brand-card p-5 sm:p-6 space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-border pb-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-brand-blue">
              Demonstration Dashboard — Illustrative Data Only (Not Actual Client Metrics)
            </p>
            <h3 className="font-editorial text-2xl font-medium text-brand-navy">
              How we report monthly profile actions
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {(Object.keys(DEMO_VISIBILITY_DATA) as MetricTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setMetricTab(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  metricTab === tab
                    ? "bg-brand-blue text-white"
                    : "bg-brand-ice text-brand-navy border border-brand-border hover:border-brand-blue"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {DEMO_VISIBILITY_DATA[metricTab].map((item, idx) => {
            const barClasses = [
              "bg-brand-slate/60",
              "bg-brand-blue/80",
              "bg-brand-blue",
              "bg-brand-cyan",
            ];
            return (
              <div
                key={item.period}
                className="rounded-md border border-brand-border bg-brand-ice p-4 flex flex-col justify-between h-48"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-brand-navy">
                    {item.period}
                  </span>
                  <span className="text-[11px] text-brand-slate">
                    {item.stage}
                  </span>
                </div>
                <div className="flex-1 flex items-end py-3">
                  <div
                    className={`w-full rounded-sm transition-all duration-300 ${barClasses[idx]}`}
                    style={{ height: `${item.index}%` }}
                  />
                </div>
                <div className="text-[11px] text-brand-slate">
                  Demo Index: {item.index}/100
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-brand-slate leading-relaxed">
          Note: All figures above are illustrative demonstration values showing
          how profile milestones are tracked in monthly reports. DIGITEE WORLD
          does not guarantee first-position rankings or a fixed number of
          customer reviews, and before-and-after examples are published only
          with verified client authorization.
        </p>
      </div>
    </div>
  );
}
