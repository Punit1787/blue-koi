"use client";

import { useId } from "react";

type BotanicalProps = {
  className?: string;
};

export function GoldBlossom({ className }: BotanicalProps) {
  const rawId = useId();
  const petalId = `gold-blossom-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={petalId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#A67D2F" stopOpacity="0.92" />
          <stop offset="60%" stopColor="#E4C16D" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#FCEBBD" stopOpacity="0.88" />
        </radialGradient>
      </defs>
      <g transform="translate(17 17)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d="M0 -1C-3.8 -3.8 -4.6 -9.4 -1.4 -11.6C-0.5 -12.2 0.5 -12.2 1.4 -11.6C4.6 -9.4 3.8 -3.8 0 -1Z"
            fill={`url(#${petalId})`}
            stroke="#FFF4D4"
            strokeOpacity="0.5"
            strokeWidth="0.4"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="1.9" fill="#FFF6DC" fillOpacity="0.95" />
        <circle cx="0" cy="0" r="0.85" fill="#9E7428" fillOpacity="0.8" />
      </g>
    </svg>
  );
}
