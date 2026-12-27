"use client";

import { useId } from "react";

type BotanicalProps = {
  className?: string;
};

export function BlueLeaf({ className }: BotanicalProps) {
  const rawId = useId();
  const gradId = `blue-leaf-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 64 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="4"
          y1="26"
          x2="60"
          y2="10"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1E5F8C" stopOpacity="0.88" />
          <stop offset="48%" stopColor="#58B6D8" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#B8F0F7" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <path
        d="M4 25.5C13 8.5 34 2.5 60 8.5C50 24.5 29 31.5 4 25.5Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M4 25.5C13 8.5 34 2.5 60 8.5"
        stroke="#D4F7FC"
        strokeOpacity="0.55"
        strokeWidth="0.7"
      />
      <path
        d="M4.5 25.2C18 18.8 36 13.5 58.2 9.1"
        stroke="#E4FBFF"
        strokeOpacity="0.55"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M19 19.6C20 15.2 22.8 11.8 26.2 9.5M30 15.5C32.2 12.1 35.6 9.8 39.2 8.4M27 17.5C31.5 18.6 35.8 19.1 40.5 18.2M38.5 13.2C42.2 13.7 45.8 13.5 49.4 12.4"
        stroke="#DFF9FF"
        strokeOpacity="0.36"
        strokeWidth="0.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
