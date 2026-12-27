"use client";

import { useId } from "react";

type BotanicalProps = {
  className?: string;
};

export function BlueBlossom({ className }: BotanicalProps) {
  const rawId = useId();
  const petalId = `blue-blossom-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 38 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={petalId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1D6796" stopOpacity="0.85" />
          <stop offset="56%" stopColor="#72D1EC" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#D3F6FC" stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <g transform="translate(19 19)">
        {[18, 90, 162, 234, 306].map((angle) => (
          <path
            key={angle}
            d="M0 -1.2C-4.4 -4.8 -5.4 -11.4 0 -14.4C5.4 -11.4 4.4 -4.8 0 -1.2Z"
            fill={`url(#${petalId})`}
            stroke="#D6F8FF"
            strokeOpacity="0.45"
            strokeWidth="0.45"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle cx="0" cy="0" r="2.2" fill="#F2F9FC" fillOpacity="0.9" />
        <circle cx="0" cy="0" r="1.05" fill="#E3C275" />
      </g>
    </svg>
  );
}
