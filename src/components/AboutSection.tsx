import React from "react";
import Link from "next/link";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--bg2)] py-16 sm:py-20 lg:py-32"
    >
      {/* Full-bleed crisp theme-aware background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-bg-light.jpg"
          alt=""
          className="show-in-light h-full w-full object-cover object-[75%_center] sm:object-right"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-bg-dark.jpg"
          alt=""
          className="show-in-dark h-full w-full object-cover object-[75%_center] sm:object-right"
        />

        {/* Mobile readability overlay + desktop left-only scrim */}
        <div
          className="absolute inset-0 bg-[var(--bg2)]/75 lg:hidden"
        />
        <div
          className="hidden lg:block absolute inset-y-0 left-0 w-1/2"
          style={{
            background:
              "linear-gradient(90deg, var(--bg2) 0%, transparent 100%)",
            opacity: 0.65,
          }}
        />

        {/* Seamless top termination into Industries section (--bg2) */}
        <div
          className="absolute inset-x-0 top-0 h-28"
          style={{
            background:
              "linear-gradient(to bottom, var(--bg2) 0%, transparent 100%)",
          }}
        />

        {/* Seamless bottom termination into Why Choose Us section (--bg2) */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(to top, var(--bg2) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-6">
        <div className="max-w-[520px]">
          <div className="inline-flex items-center gap-3 text-[0.78rem] font-extrabold uppercase tracking-[0.24em] text-[var(--cyan)]">
            <span
              aria-hidden="true"
              className="h-3.5 w-[2px] rounded-full bg-[var(--violet)]"
            />
            ABOUT ZENTRIX
          </div>

          <h2 className="mt-3.5 text-[clamp(1.9rem,3.6vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.02em] text-[var(--text)]">
            A Technology Company
            <br />
            for the Digital Era.
          </h2>

          <p className="mt-4 max-w-[440px] text-[1rem] font-medium leading-relaxed text-[var(--mute)]">
            Building smart, scalable and reliable digital solutions for
            businesses and organizations.
          </p>

          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--card)]/80 px-7 py-3 text-[0.94rem] font-bold text-[var(--text)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--blue)]"
          >
            Know More <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
