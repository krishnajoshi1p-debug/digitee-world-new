"use client";

import React from "react";
import { PauseCircle, PlayCircle } from "lucide-react";
import { useColorMode } from "./ThemeProvider";

export function MotionToggleButton() {
  const { motionPreference, toggleMotionPreference } = useColorMode();
  const isReduced = motionPreference === "reduced";

  return (
    <button
      type="button"
      onClick={toggleMotionPreference}
      aria-pressed={isReduced}
      aria-label={
        isReduced
          ? "Animations are currently reduced. Click to enable standard motion."
          : "Animations are enabled. Click to reduce motion across the site."
      }
      className="inline-flex items-center gap-1.5 rounded border border-brand-border-dark bg-brand-navy-deep px-2.5 py-1 text-xs font-medium text-brand-on-dark hover:text-white hover:border-brand-cyan transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
    >
      {isReduced ? (
        <PauseCircle className="h-3.5 w-3.5 text-brand-cyan" />
      ) : (
        <PlayCircle className="h-3.5 w-3.5 text-brand-cyan" />
      )}
      <span>{isReduced ? "Animations: Reduced" : "Animations: On"}</span>
    </button>
  );
}
