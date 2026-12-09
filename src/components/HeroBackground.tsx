import React from "react";

export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Light mode background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-bg.jpg"
        alt=""
        className="show-in-light h-full w-full object-cover object-[78%_center] opacity-95 sm:object-right"
      />
      {/* Dark mode background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-bg-dark.jpg"
        alt=""
        className="show-in-dark h-full w-full object-cover object-[78%_center] opacity-95 sm:object-right"
      />
      {/* Mobile subtle readability scrim */}
      <div
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(to bottom, transparent 20%, var(--bg) 95%)",
          opacity: 0.45,
        }}
      />
      {/* Radial blue-violet atmospheric accent */}
      <div
        className="show-in-light absolute -top-24 right-0 h-[90%] w-[70%]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(36,87,214,0.10), transparent)",
        }}
      />
      <div
        className="show-in-dark absolute -top-24 right-0 h-[90%] w-[70%]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(23,107,255,0.22), transparent)",
        }}
      />
      {/* Smooth bottom fade into Services section background (--bg2) */}
      <div
        className="absolute inset-x-0 bottom-0 h-48"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, var(--bg2) 95%)",
        }}
      />
    </div>
  );
}
