import React from "react";

export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="gentrix-g-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C8FF" />
          <stop offset="50%" stopColor="#176BFF" />
          <stop offset="100%" stopColor="#874BFF" />
        </linearGradient>
      </defs>
      <text
        x="24"
        y="40"
        textAnchor="middle"
        fontFamily="var(--font-manrope), Manrope, sans-serif"
        fontWeight="800"
        fontStyle="italic"
        fontSize="44"
        fill="url(#gentrix-g-grad)"
      >
        Z
      </text>
    </svg>
  );
}

export function BrandLogo({ size = 40 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5">
      <BrandMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="text-[1.08rem] font-extrabold tracking-[0.04em] text-[var(--text)] sm:text-[1.25rem]">
          ZENTRIX
        </span>
        <span className="mt-[2px] text-[0.46rem] font-semibold tracking-[0.2em] text-[var(--mute)] sm:mt-[3px] sm:text-[0.52rem] sm:tracking-[0.26em]">
          GLOBAL TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
