import React from "react";
import Link from "next/link";
import { Eye, Layers, PlayCircle, Target, Users } from "lucide-react";

const ABOUT_PILLARS = [
  {
    title: "Our Mission",
    description: "Deliver innovative and impactful solutions.",
    icon: <Target className="h-5 w-5" strokeWidth={2} />,
  },
  {
    title: "Our Vision",
    description: "To be a global leader in digital engineering.",
    icon: <Eye className="h-5 w-5" strokeWidth={2} />,
  },
  {
    title: "Our Values",
    description: "Innovation, reliability, transparency and growth.",
    icon: <Layers className="h-5 w-5" strokeWidth={2} />,
  },
  {
    title: "Our Team",
    description: "A team of passionate experts and problem solvers.",
    icon: <Users className="h-5 w-5" strokeWidth={2} />,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--bg)]"
    >
      {/* Full-Section Background Layer (flows seamlessly behind both banner & 4 pillars) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-bg-sage.jpg"
          alt=""
          className="show-in-light h-full w-full object-cover object-[72%_42%] opacity-95 sm:object-[right_42%]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 22%, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 22%, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/about-bg-dark-v2.jpg"
          alt=""
          className="show-in-dark h-full w-full object-cover object-[72%_42%] opacity-95 sm:object-[right_42%]"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 76%, rgba(0,0,0,0) 100%)",
          }}
        />

        {/* Smooth top blend from Industries section (--bg2) */}
        <div
          className="absolute inset-x-0 top-0 h-24"
          style={{
            background:
              "linear-gradient(to bottom, var(--bg2) 0%, transparent 100%)",
          }}
        />

        {/* Mobile readability overlay + desktop left-only scrim */}
        <div className="absolute inset-0 bg-[var(--bg)]/72 lg:hidden" />
        <div
          className="absolute inset-y-0 left-0 hidden w-[48%] lg:block"
          style={{
            background:
              "linear-gradient(90deg, var(--bg) 0%, transparent 100%)",
            opacity: 0.72,
          }}
        />

        {/* Smooth bottom dissolve into Why Choose Us (--bg2) */}
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              "linear-gradient(to top, var(--bg2) 0%, color-mix(in srgb, var(--bg) 55%, transparent) 58%, transparent 100%)",
          }}
        />
      </div>

      {/* Upper Feature Banner */}
      <div className="relative z-10 pt-14 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-6">
          <div className="max-w-[520px]">
            <div className="inline-flex items-center gap-3 text-[0.78rem] font-bold uppercase tracking-[0.22em] text-[var(--blue)]">
              <span
                aria-hidden="true"
                className="h-3.5 w-[2px] rounded-full bg-[var(--blue)]"
              />
              ABOUT ZENTRIX
            </div>

            <h2 className="mt-3.5 text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--text)]">
              A Technology Company
              <br />
              for the <span className="gradient-text">Digital Era.</span>
            </h2>

            <p className="mt-4 max-w-[440px] text-[1.0625rem] font-normal leading-relaxed text-[var(--text)]/88">
              Building smart, scalable and reliable digital solutions for
              businesses and organizations.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/about"
                className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-[0.95rem] font-semibold sm:w-auto"
              >
                Know More <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/about"
                className="btn-outline inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--card)]/75 px-6 py-3 text-[0.95rem] font-semibold sm:w-auto"
              >
                <PlayCircle
                  className="h-[18px] w-[18px] text-[var(--blue)]"
                  strokeWidth={2}
                />
                Company Overview
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Pillar Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-12 pt-6 sm:px-6 sm:pb-14 lg:pb-16 lg:pt-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {ABOUT_PILLARS.map((pillar) => (
            <div key={pillar.title} className="flex items-start gap-3.5 text-left">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--blue)]/14 text-[var(--blue)]">
                {pillar.icon}
              </span>
              <div className="min-w-0">
                <h3 className="text-[1.06rem] font-semibold leading-snug text-[var(--text)]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-[0.88rem] font-normal leading-relaxed text-[var(--text)]/82">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
