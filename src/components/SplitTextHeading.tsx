"use client";

import React, { useRef } from "react";
import { useInView } from "framer-motion";
import { useShouldReduceMotion } from "./ThemeProvider";

export interface SplitTextHeadingProps {
  as?: "h1" | "h2" | "h3";
  text?: string;
  lines?: string[];
  splitBy?: "words" | "chars";
  trigger?: "mount" | "inView";
  className?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
}

export function SplitTextHeading({
  as: Tag = "h2",
  text,
  lines,
  splitBy = "words",
  trigger = "inView",
  className = "",
  stagger,
  duration,
  delay = 0,
}: SplitTextHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useShouldReduceMotion();
  const inView = useInView(headingRef, { once: true, amount: 0.1 });
  const shouldAnimate =
    !prefersReducedMotion && (trigger === "mount" ? true : inView);

  const resolvedLines = lines && lines.length > 0 ? lines : [text ?? ""];
  const fullText = resolvedLines.join(" ");

  const tokenCount =
    splitBy === "chars"
      ? resolvedLines.reduce(
          (sum, line) => sum + line.replace(/\s+/g, "").length,
          0
        )
      : resolvedLines.reduce(
          (sum, line) => sum + line.trim().split(/\s+/).filter(Boolean).length,
          0
        );

  const requestedStagger = stagger ?? (splitBy === "chars" ? 0.014 : 0.04);
  const tokenStagger =
    tokenCount > 1
      ? Math.min(requestedStagger, 0.45 / tokenCount)
      : requestedStagger;
  const tokenDuration = Math.min(
    duration ?? (splitBy === "chars" ? 0.34 : 0.38),
    0.42
  );

  if (prefersReducedMotion) {
    return (
      <Tag ref={headingRef} className={className}>
        {resolvedLines.length > 1
          ? resolvedLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))
          : fullText}
      </Tag>
    );
  }

  let runningIndex = 0;

  return (
    <Tag ref={headingRef} className={className} aria-label={fullText}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        {resolvedLines.map((line, lineIdx) => {
          const words = line.trim().split(/\s+/).filter(Boolean);
          const lineContent = words.map((word, wordIdx) => {
            const addSpace = wordIdx < words.length - 1;

            if (splitBy === "chars") {
              const chars = Array.from(word);
              return (
                <React.Fragment key={`${lineIdx}-w-${wordIdx}`}>
                  <span className="inline-block whitespace-nowrap">
                    {chars.map((char, charIdx) => {
                      const idx = runningIndex++;
                      const delayMs = Math.round((delay + idx * tokenStagger) * 1000);
                      const durMs = Math.round(tokenDuration * 1000);
                      return (
                        <span
                          key={`${lineIdx}-w-${wordIdx}-c-${charIdx}`}
                          className="inline-block overflow-hidden align-bottom pt-[0.04em] -mt-[0.04em] pb-[0.12em] -mb-[0.12em]"
                        >
                          <span
                            className={`inline-block ${
                              shouldAnimate ? "dw-split-token" : ""
                            }`}
                            style={
                              shouldAnimate
                                ? ({
                                    "--split-dur": `${durMs}ms`,
                                    "--split-delay": `${delayMs}ms`,
                                  } as React.CSSProperties)
                                : undefined
                            }
                          >
                            {char}
                          </span>
                        </span>
                      );
                    })}
                  </span>
                  {addSpace ? " " : null}
                </React.Fragment>
              );
            }

            const idx = runningIndex++;
            const delayMs = Math.round((delay + idx * tokenStagger) * 1000);
            const durMs = Math.round(tokenDuration * 1000);
            return (
              <React.Fragment key={`${lineIdx}-w-${wordIdx}`}>
                <span className="inline-block overflow-hidden align-bottom pt-[0.04em] -mt-[0.04em] pb-[0.12em] -mb-[0.12em]">
                  <span
                    className={`inline-block ${
                      shouldAnimate ? "dw-split-token" : ""
                    }`}
                    style={
                      shouldAnimate
                        ? ({
                            "--split-dur": `${durMs}ms`,
                            "--split-delay": `${delayMs}ms`,
                          } as React.CSSProperties)
                        : undefined
                    }
                  >
                    {word}
                  </span>
                </span>
                {addSpace ? " " : null}
              </React.Fragment>
            );
          });

          return resolvedLines.length > 1 ? (
            <span key={`line-${lineIdx}`} className="block">
              {lineContent}
            </span>
          ) : (
            <React.Fragment key={`line-${lineIdx}`}>
              {lineContent}
            </React.Fragment>
          );
        })}
      </span>
    </Tag>
  );
}
