import React from "react";

export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[var(--bg)]"
    >
      {/* Light mode sage architectural hero background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-bg-sage.jpg"
        alt=""
        className="show-in-light h-full w-full object-cover object-center opacity-95 sm:object-right"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 52%, rgba(0,0,0,0.58) 76%, rgba(0,0,0,0) 97%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 52%, rgba(0,0,0,0.58) 76%, rgba(0,0,0,0) 97%)",
        }}
      />
      {/* Dark mode background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-bg-dark-v3.jpg"
        alt=""
        className="show-in-dark h-full w-full object-cover object-center opacity-95 sm:object-right"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 55%, rgba(0,0,0,0.6) 78%, rgba(0,0,0,0) 97%)",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 55%, rgba(0,0,0,0.6) 78%, rgba(0,0,0,0) 97%)",
        }}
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
      {/* Dark-mode blue-violet atmospheric accent */}
      <div
        className="show-in-dark absolute -top-24 right-0 h-[90%] w-[70%]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(23,107,255,0.22), transparent)",
        }}
      />
    </div>
  );
}
