"use client";

import { useId } from "react";

type BotanicalProps = {
  className?: string;
};

export function GoldLeaf({ className }: BotanicalProps) {
  const rawId = useId();
  const gradId = `gold-leaf-${rawId.replace(/:/g, "")}`;

  return (
    <svg
      viewBox="0 0 56 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="10"
          y1="38"
          x2="48"
          y2="6"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#9C7631" stopOpacity="0.9" />
          <stop offset="48%" stopColor="#DFBA6A" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#F8E4AC" stopOpacity="0.96" />
        </linearGradient>
      </defs>
      {/* Delicate stem */}
      <path
        d="M6 39.5C11.5 34.5 15.8 30.2 19.6 25.8"
        stroke="#CFA654"
        strokeOpacity="0.82"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Ginkgo-inspired floating gold leaf */}
      <path
        d="M19.2 26.2C11.5 22.8 11.8 13.8 18.6 9.8C23.8 6.8 29.8 6.5 33.4 9.5C34.2 10.2 34.8 11.3 35.6 10.8C36.6 10.2 37.5 7.4 40.4 7.8C46.5 8.8 50.6 15.8 47.4 23.2C44.2 30.4 33.8 31.6 26.2 28.4C23.6 27.3 21.1 26.9 19.2 26.2Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M19.2 26.2C11.5 22.8 11.8 13.8 18.6 9.8C23.8 6.8 29.8 6.5 33.4 9.5C34.2 10.2 34.8 11.3 35.6 10.8C36.6 10.2 37.5 7.4 40.4 7.8C46.5 8.8 50.6 15.8 47.4 23.2C44.2 30.4 33.8 31.6 26.2 28.4"
        stroke="#FFF0C4"
        strokeOpacity="0.58"
        strokeWidth="0.65"
      />
      {/* Fan veins */}
      <path
        d="M19.8 25.5L26 11.6M20.2 25.5L32.8 13.2M20.6 25.6L41.4 13.6M21.2 25.8L45.4 20.6M22 26.1L38.2 26.6"
        stroke="#7D5A1D"
        strokeOpacity="0.28"
        strokeWidth="0.55"
        strokeLinecap="round"
      />
    </svg>
  );
}
