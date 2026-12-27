"use client";

import { useId } from "react";

type BotanicalProps = {
  className?: string;
};

export function WhiteLeaf({ className }: BotanicalProps) {
  const rawId = useId();
  const gradId = `white-leaf-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 60 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="3"
          y1="20"
          x2="57"
          y2="11"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#CBE7F2" stopOpacity="0.78" />
          <stop offset="52%" stopColor="#F1F9FC" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.96" />
        </linearGradient>
      </defs>
      <path
        d="M3 19.5C14 5.5 36 2 57 12C44 26.5 22 28.5 3 19.5Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M3 19.5C14 5.5 36 2 57 12C44 26.5 22 28.5 3 19.5Z"
        stroke="#FFFFFF"
        strokeOpacity="0.6"
        strokeWidth="0.65"
      />
      <path
        d="M4 19.2C18 14.8 36 12.6 55.2 12.1"
        stroke="#9BD2E6"
        strokeOpacity="0.5"
        strokeWidth="0.75"
        strokeLinecap="round"
      />
      <path
        d="M18 15.1C20.5 11.4 24.4 9.1 28.8 7.8M29 13.6C32.4 10.6 36.6 9.1 40.9 8.7M25 14.9C29.1 17.5 33.8 19 38.8 19"
        stroke="#9AD1E5"
        strokeOpacity="0.34"
        strokeWidth="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}
