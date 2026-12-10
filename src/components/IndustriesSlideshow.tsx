"use client";

import React from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
} from "lucide-react";
import { INDUSTRIES } from "@/lib/data";
import { IndustryItem } from "@/lib/types";

const INDUSTRY_ICONS: Record<IndustryItem["iconName"], React.ReactNode> = {
  GraduationCap: (
    <GraduationCap className="h-7 w-7 text-[var(--cyan)]" strokeWidth={1.7} />
  ),
  HeartPulse: (
    <HeartPulse className="h-7 w-7 text-[var(--cyan)]" strokeWidth={1.7} />
  ),
  Building2: (
    <Building2 className="h-7 w-7 text-[var(--cyan)]" strokeWidth={1.7} />
  ),
  ShoppingBag: (
    <ShoppingBag className="h-7 w-7 text-[var(--cyan)]" strokeWidth={1.7} />
  ),
  Factory: (
    <Factory className="h-7 w-7 text-[var(--cyan)]" strokeWidth={1.7} />
  ),
  Briefcase: (
    <Briefcase className="h-7 w-7 text-[var(--cyan)]" strokeWidth={1.7} />
  ),
};

export function IndustriesSlideshow() {
  const slides = [...INDUSTRIES, ...INDUSTRIES];

  return (
    <div className="relative mt-9 overflow-hidden">
      {/* Subtle edge fades into --bg2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 opacity-75 sm:w-8"
        style={{
          background: "linear-gradient(to right, var(--bg2), transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 opacity-75 sm:w-8"
        style={{
          background: "linear-gradient(to left, var(--bg2), transparent)",
        }}
      />

      <div className="animate-industry-slide gap-3.5 py-2 sm:gap-4">
        {slides.map((industry, idx) => (
          <Link
            key={`${industry.slug}-${idx}`}
            href={`/industries#${industry.slug}`}
            className="flex w-[160px] shrink-0 flex-col items-center gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--card)] px-3.5 py-5 text-[0.88rem] font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--blue)] sm:w-[215px] sm:gap-3 sm:px-4 sm:py-6 sm:text-[0.95rem]"
          >
            {INDUSTRY_ICONS[industry.iconName]}
            <span>{industry.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
