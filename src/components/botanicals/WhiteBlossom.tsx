"use client";

import { useId } from "react";

type BotanicalProps = {
  className?: string;
};

export function WhiteBlossom({ className }: BotanicalProps) {
  const rawId = useId();
  const petalId = `white-blossom-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={petalId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D7F1F9" stopOpacity="0.96" />
          <stop offset="68%" stopColor="#F7FCFF" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.72" />
        </radialGradient>
      </defs>
      <g transform="translate(20 20)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d="M0 -1.5C-4.6 -5.2 -6.2 -12.6 -1.6 -15.4C-0.5 -16.1 0.5 -16.1 1.6 -15.4C6.2 -12.6 4.6 -5.2 0 -1.5Z"
            fill={`url(#${petalId})`}
            stroke="#FFFFFF"
            strokeOpacity="0.5"
            strokeWidth="0.45"
            transform={`rotate(${angle})`}
          />
        ))}
        {/* Delicate stamens */}
        <circle cx="0" cy="0" r="2.1" fill="#E8CA7E" fillOpacity="0.92" />
        <circle cx="-3.1" cy="-2.4" r="0.75" fill="#F8E7B2" />
        <circle cx="3.3" cy="-2.1" r="0.7" fill="#F8E7B2" />
        <circle cx="2.5" cy="3.1" r="0.7" fill="#F8E7B2" />
        <circle cx="-2.4" cy="3.2" r="0.7" fill="#F8E7B2" />
        <circle cx="0" cy="-4.2" r="0.65" fill="#F8E7B2" />
      </g>
    </svg>
  );
}
