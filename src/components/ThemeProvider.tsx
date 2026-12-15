"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { SmoothScroll } from "./SmoothScroll";

export type ColorMode = "dark" | "light";
export type MotionPreference = "standard" | "reduced";

interface ThemeModeContextValue {
  mode: ColorMode;
  toggleMode: () => void;
  setMode: (mode: ColorMode) => void;
  motionPreference: MotionPreference;
  toggleMotionPreference: () => void;
}

const STORAGE_KEY = "dw-color-mode";
const MODE_EVENT = "dw-color-mode-change";

const MOTION_STORAGE_KEY = "dw-motion-mode";
const MOTION_EVENT = "dw-motion-mode-change";

function readClientMode(): ColorMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

function subscribeMode(callback: () => void): () => void {
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(MODE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(MODE_EVENT, onChange);
  };
}

function getServerMode(): ColorMode {
  return "dark";
}

function readClientMotion(): MotionPreference {
  try {
    const saved = window.localStorage.getItem(MOTION_STORAGE_KEY);
    return saved === "reduced" ? "reduced" : "standard";
  } catch {
    return "standard";
  }
}

function subscribeMotion(callback: () => void): () => void {
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(MOTION_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(MOTION_EVENT, onChange);
  };
}

function getServerMotion(): MotionPreference {
  return "standard";
}

const ThemeModeContext = createContext<ThemeModeContextValue>({
  mode: "dark",
  toggleMode: () => {},
  setMode: () => {},
  motionPreference: "standard",
  toggleMotionPreference: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mode = useSyncExternalStore(
    subscribeMode,
    readClientMode,
    getServerMode
  );
  const motionPreference = useSyncExternalStore(
    subscribeMotion,
    readClientMotion,
    getServerMotion
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", mode === "dark");
  }, [mode]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dw-reduced-motion",
      motionPreference === "reduced"
    );
  }, [motionPreference]);

  const setMode = (next: ColorMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.classList.toggle("dark", next === "dark");
    window.dispatchEvent(new Event(MODE_EVENT));
  };

  const toggleMode = () => {
    setMode(mode === "dark" ? "light" : "dark");
  };

  const toggleMotionPreference = () => {
    const next: MotionPreference =
      motionPreference === "reduced" ? "standard" : "reduced";
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.classList.toggle(
      "dw-reduced-motion",
      next === "reduced"
    );
    window.dispatchEvent(new Event(MOTION_EVENT));
  };

  return (
    <ThemeModeContext.Provider
      value={{
        mode,
        toggleMode,
        setMode,
        motionPreference,
        toggleMotionPreference,
      }}
    >
      <MotionConfig
        reducedMotion={motionPreference === "reduced" ? "always" : "user"}
      >
        <SmoothScroll disabled={motionPreference === "reduced"} />
        <div className="min-h-screen flex flex-col bg-brand-white text-brand-navy transition-colors duration-200">
          {children}
        </div>
      </MotionConfig>
    </ThemeModeContext.Provider>
  );
}

export function useColorMode() {
  return useContext(ThemeModeContext);
}

export function useShouldReduceMotion(): boolean {
  const { motionPreference } = useContext(ThemeModeContext);
  const osReduced = useReducedMotion();
  return Boolean(osReduced) || motionPreference === "reduced";
}
