import React, { useId } from "react";

// MultiSarv "MS" monogram. Keep in sync with public/favicon.svg.
export default function Logo({ className = "w-14 h-14" }: { className?: string }) {
  const gradientId = useId();
  return (
    <svg viewBox="0 0 512 512" className={className} role="img" aria-label="MultiSarv logo">
      <defs>
        <linearGradient id={gradientId} x1="70" y1="400" x2="440" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1677ff" />
          <stop offset="0.55" stopColor="#1ec8ff" />
          <stop offset="1" stopColor="#ff9800" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill="#0b1220" />
      <g fill="none" stroke={`url(#${gradientId})`} strokeWidth="42" strokeLinejoin="round" strokeLinecap="round">
        <path d="M92 376V138l82 128 82-128v238" />
        <path d="M430 182c-8-30-38-46-74-46-40 0-66 22-66 52 0 30 24 44 62 55 42 12 70 27 70 62 0 36-32 58-72 58-38 0-68-18-76-52" />
      </g>
    </svg>
  );
}
