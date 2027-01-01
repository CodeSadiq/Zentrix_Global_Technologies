import React from "react";

export function BrandMark({
  size = 36,
}: {
  size?: number;
  lightVariant?: "sage" | "cream";
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="10" fill="#C8F03C" />
      <path
        d="M25 12.5A9 9 0 1 0 26.5 20H19"
        fill="none"
        stroke="#0C0C0C"
        strokeWidth="4"
      />
    </svg>
  );
}

export function BrandLogo({
  size = 36,
}: {
  size?: number;
  lightVariant?: "sage" | "cream";
}) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <BrandMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-bold tracking-[0.08em] text-white">
          GENTRIX
        </span>
        <span className="mt-0.5 text-[0.54rem] font-semibold tracking-[0.26em] text-[#9B9B96]">
          GLOBAL TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
