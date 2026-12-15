import React from "react";

export function InstagramLogoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ig-brand-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FCAF45" />
          <stop offset="35%" stopColor="#FD1D1D" />
          <stop offset="68%" stopColor="#E1306C" />
          <stop offset="100%" stopColor="#833AB4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-brand-grad)" />
      <rect
        x="6.2"
        y="6.2"
        width="11.6"
        height="11.6"
        rx="3.4"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="2.7" stroke="#FFFFFF" strokeWidth="1.8" />
      <circle cx="15.7" cy="8.3" r="0.9" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookLogoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1877F2" />
      <path
        d="M13.5 19v-6.2h2.1l.3-2.4h-2.4V8.9c0-.7.2-1.2 1.2-1.2h1.3V5.5c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.1-3.2 3.3v1.7H8.8v2.4h2.1V19h2.6z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function MetaLogoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.8 6.5c-2.4 0-4.3 2.7-4.3 5.8 0 2.5 1.3 4.2 3.1 4.2 1.5 0 2.7-1.1 4.4-3.8l1.2-2c.6-1 1.2-1.9 1.7-2.6.9 1.2 1.8 2.8 2.8 4.4 1.5 2.5 2.7 4 4.4 4 1.8 0 3.1-1.7 3.1-4.2 0-3.1-1.9-5.8-4.3-5.8-1.5 0-2.7.9-4.1 2.9-.4.6-.8 1.2-1.2 1.8-.3-.5-.7-1.1-1-1.6-1.4-2.1-2.6-3.1-4.2-3.1zm.1 2c.9 0 1.7.7 2.8 2.4.4.6.8 1.3 1.2 2-.9 1.4-1.8 2.3-2.9 2.3-.9 0-1.6-.9-1.6-2.4 0-2 .8-4.3 2.1-4.3h-1.6zm10.2 0c1.3 0 2.1 2.3 2.1 4.3 0 1.5-.7 2.4-1.6 2.4-1.1 0-2-.9-3-2.5l-.6-1c.9-1.5 1.9-3.2 3.1-3.2z"
        fill="#0081FB"
      />
    </svg>
  );
}

export function YouTubeLogoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000" />
      <path d="M10 9l5.5 3-5.5 3V9z" fill="#FFFFFF" />
    </svg>
  );
}

export function LinkedInLogoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
      <path
        d="M7.5 9.8v7.7M7.5 6.8v.2M11 17.5v-4.4c0-1.6 1-2.6 2.3-2.6 1.3 0 2 1 2 2.6v4.4M11 9.8v7.7"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
