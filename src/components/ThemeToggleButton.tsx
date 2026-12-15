"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useColorMode } from "./ThemeProvider";

export function ThemeToggleButton() {
  const { mode, toggleMode } = useColorMode();
  const isDark = mode === "dark";

  return (
    <motion.button
      type="button"
      onClick={toggleMode}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Dark mode (click for Light mode)" : "Light mode (click for Dark mode)"}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="group relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-brand-border bg-brand-card text-brand-navy hover:border-brand-blue hover:bg-brand-ice transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="moon"
            initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="inline-flex items-center justify-center group-hover:-rotate-12 transition-transform duration-200"
          >
            <Moon className="h-4.5 w-4.5 text-brand-cyan" />
          </motion.span>
        ) : (
          <motion.span
            key="sun"
            initial={{ rotate: 45, opacity: 0, scale: 0.7 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -45, opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="inline-flex items-center justify-center group-hover:rotate-45 transition-transform duration-200"
          >
            <Sun className="h-4.5 w-4.5 text-brand-navy" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
