import React from "react";

export function BrandMark({
  size = 40,
  lightVariant = "sage",
}: {
  size?: number;
  lightVariant?: "sage" | "cream";
}) {
  const lightGradId =
    lightVariant === "cream"
      ? "gentrix-g-grad-light-cream"
      : "gentrix-g-grad-light";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="gentrix-g-grad-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C8FF" />
          <stop offset="50%" stopColor="#176BFF" />
          <stop offset="100%" stopColor="#874BFF" />
        </linearGradient>
        <linearGradient id="gentrix-g-grad-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3F6B5C" />
          <stop offset="100%" stopColor="#5A8272" />
        </linearGradient>
        <linearGradient
          id="gentrix-g-grad-light-cream"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E3F2EB" />
        </linearGradient>
      </defs>
      <text
        x="24"
        y="40"
        textAnchor="middle"
        fontFamily="var(--font-dm-sans), DM Sans, sans-serif"
        fontWeight="700"
        fontStyle="italic"
        fontSize="44"
        fill="url(#gentrix-g-grad-dark)"
        className="show-in-dark"
      >
        Z
      </text>
      <text
        x="24"
        y="40"
        textAnchor="middle"
        fontFamily="var(--font-dm-sans), DM Sans, sans-serif"
        fontWeight="700"
        fontStyle="italic"
        fontSize="44"
        fill={`url(#${lightGradId})`}
        className="show-in-light"
      >
        Z
      </text>
    </svg>
  );
}

export function BrandLogo({
  size = 40,
  lightVariant = "sage",
}: {
  size?: number;
  lightVariant?: "sage" | "cream";
}) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      <BrandMark size={size} lightVariant={lightVariant} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.08rem] font-bold tracking-[0.04em] text-[var(--text)] sm:text-[1.25rem]">
          ZENTRIX
        </span>
        <span className="mt-[2px] text-[0.46rem] font-semibold tracking-[0.2em] text-[var(--mute)] sm:mt-[3px] sm:text-[0.52rem] sm:tracking-[0.26em]">
          GLOBAL TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
