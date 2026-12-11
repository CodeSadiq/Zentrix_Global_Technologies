import React from "react";

const TOP_Z_PATH =
  "M 14 32 L 23.6 18.6 Q 25.5 16 29 16 L 83 16 Q 91.2 16 87.6 22.8 L 60.2 62 L 45.2 62 L 66.8 32 Z";
const BOTTOM_Z_PATH =
  "M 86 68 L 76.4 81.4 Q 74.5 84 71 84 L 17 84 Q 8.8 84 12.4 77.2 L 38.2 40.3 Q 39.8 38 42.6 38 L 54.8 38 L 33.2 68 Z";

export function BrandMark({
  size = 40,
  lightVariant = "sage",
}: {
  size?: number;
  lightVariant?: "sage" | "cream";
}) {
  const lightTopId =
    lightVariant === "cream"
      ? "gentrix-z-top-cream"
      : "gentrix-z-top-sage";
  const lightBotId =
    lightVariant === "cream"
      ? "gentrix-z-bot-cream"
      : "gentrix-z-bot-sage";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        {/* Dark Mode Gradients (matching reference split cyan/royal-blue mark) */}
        <linearGradient id="gentrix-z-top-dark" x1="0" y1="0.3" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#176BFF" />
          <stop offset="100%" stopColor="#00C8FF" />
        </linearGradient>
        <linearGradient id="gentrix-z-bot-dark" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#093287" />
          <stop offset="100%" stopColor="#1560DC" />
        </linearGradient>

        {/* Light Mode Sage Green Gradients */}
        <linearGradient id="gentrix-z-top-sage" x1="0" y1="0.3" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#3F6B5C" />
          <stop offset="100%" stopColor="#659783" />
        </linearGradient>
        <linearGradient id="gentrix-z-bot-sage" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#1D362D" />
          <stop offset="100%" stopColor="#355B4E" />
        </linearGradient>

        {/* Light Mode Cream/White Gradients (for dark green globe & footer) */}
        <linearGradient id="gentrix-z-top-cream" x1="0" y1="0.3" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#E6F2EC" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="gentrix-z-bot-cream" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#A9CFC0" />
          <stop offset="100%" stopColor="#D4E8DF" />
        </linearGradient>
      </defs>

      <g className="show-in-dark">
        <path d={TOP_Z_PATH} fill="url(#gentrix-z-top-dark)" />
        <path d={BOTTOM_Z_PATH} fill="url(#gentrix-z-bot-dark)" />
      </g>

      <g className="show-in-light">
        <path d={TOP_Z_PATH} fill={`url(#${lightTopId})`} />
        <path d={BOTTOM_Z_PATH} fill={`url(#${lightBotId})`} />
      </g>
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
        <span
          className="text-[1.08rem] font-bold tracking-[0.04em] text-[var(--text)] sm:text-[1.25rem]"
          style={{ fontFamily: "var(--font-display), Montserrat, sans-serif" }}
        >
          ZENTRIX
        </span>
        <span
          className="mt-[2px] text-[0.46rem] font-semibold tracking-[0.2em] text-[var(--mute)] sm:mt-[3px] sm:text-[0.52rem] sm:tracking-[0.24em]"
          style={{ fontFamily: "var(--font-display), Montserrat, sans-serif" }}
        >
          GLOBAL TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
