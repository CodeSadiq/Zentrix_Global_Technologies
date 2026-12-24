"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Cloud,
  Cpu,
  Home,
  MonitorCog,
  ShieldCheck,
} from "lucide-react";
import { SERVICES } from "@/frontend/data";
import { ServiceItem } from "@/types";
import { BrandMark } from "./BrandLogo";
import { HoverArrow } from "./HoverArrow";

const ICON_MAP: Record<ServiceItem["iconName"], React.ReactNode> = {
  MonitorCode: <MonitorCog className="h-6 w-6" strokeWidth={1.7} />,
  Cpu: <Cpu className="h-6 w-6" strokeWidth={1.7} />,
  Home: <Home className="h-6 w-6" strokeWidth={1.7} />,
  Cloud: <Cloud className="h-6 w-6" strokeWidth={1.7} />,
  BarChart3: <BarChart3 className="h-6 w-6" strokeWidth={1.7} />,
  ShieldCheck: <ShieldCheck className="h-6 w-6" strokeWidth={1.7} />,
};

const CARD_SUMMARIES: Record<ServiceItem["slug"], string> = {
  "software-development": "Websites, Web & Mobile Apps",
  "ai-automation": "Chatbots & Workflow AI",
  "smart-home-iot": "Automation & Smart Security",
  "cloud-solutions": "Hosting, DevOps & Servers",
  "digital-marketing": "SEO, Ads & Brand Growth",
  "it-infrastructure": "Networks & Cybersecurity",
};

const DEFAULT_ACCENT = {
  icon: "text-[#00C8FF]",
  bg: "bg-[#00C8FF]/10 border-[#00C8FF]/25",
};

const CARD_ACCENTS: Record<string, { icon: string; bg: string }> = {
  "software-development": {
    icon: "text-[#00C8FF]",
    bg: "bg-[#00C8FF]/10 border-[#00C8FF]/25",
  },
  "ai-automation": {
    icon: "text-[#A78BFA]",
    bg: "bg-[#874BFF]/15 border-[#874BFF]/30",
  },
  "smart-home-iot": {
    icon: "text-[#34D399]",
    bg: "bg-[#10B981]/12 border-[#10B981]/25",
  },
  "cloud-solutions": {
    icon: "text-[#60A5FA]",
    bg: "bg-[#176BFF]/15 border-[#176BFF]/30",
  },
  "digital-marketing": {
    icon: "text-[#F472B6]",
    bg: "bg-[#EC4899]/12 border-[#EC4899]/25",
  },
  "it-infrastructure": {
    icon: "text-[#818CF8]",
    bg: "bg-[#6366F1]/15 border-[#6366F1]/30",
  },
};

export function ServiceTree({ services = SERVICES }: { services?: ServiceItem[] }) {
  const items = services.length > 0 ? services : SERVICES;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [mobileExpanded, setMobileExpanded] = useState<number | null>(null);
  const selected = items[activeIndex] ?? items[0];

  const splitAt = Math.ceil(items.length / 2);
  const leftServices = items.slice(0, splitAt);
  const rightServices = items.slice(splitAt);

  const renderDesktopCard = (
    service: ServiceItem,
    idx: number,
    side: "left" | "right"
  ) => {
    const active = idx === hoveredIndex;
    return (
      <Link
        key={service.slug}
        href={`/services/${service.slug}`}
        aria-expanded={active}
        aria-controls="service-detail-panel"
        onMouseEnter={() => {
          setHoveredIndex(idx);
          setActiveIndex(idx);
        }}
        onMouseLeave={() => setHoveredIndex(null)}
        onFocus={() => {
          setHoveredIndex(idx);
          setActiveIndex(idx);
        }}
        onBlur={() => setHoveredIndex(null)}
        className={`group relative flex w-full cursor-pointer items-center justify-between gap-3.5 rounded-2xl border px-5 py-4 text-left transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.03] ${
          active
            ? "glass-service-card-active z-10 -translate-y-0.5 scale-[1.03]"
            : "glass-service-card"
        }`}
      >
        {/* Connection Dot on inner edge */}
        <span
          aria-hidden="true"
          className={`absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full transition-transform ${
            active
              ? "service-node-dot-active scale-125"
              : "bg-[var(--blue)]"
          } ${side === "left" ? "-right-[5px]" : "-left-[5px]"}`}
        />

        <div className="flex min-w-0 items-center gap-3.5">
          <span
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-colors ${
              active
                ? "service-icon-active"
                : `service-icon-idle ${(CARD_ACCENTS[service.slug] ?? DEFAULT_ACCENT).bg} ${(CARD_ACCENTS[service.slug] ?? DEFAULT_ACCENT).icon}`
            }`}
          >
            {ICON_MAP[service.iconName] ?? ICON_MAP.MonitorCode}
          </span>
          <div className="min-w-0">
            <span className="block text-[0.95rem] font-semibold leading-snug text-[var(--text)]">
              {service.name}
            </span>
            <span className="mt-0.5 block truncate text-[0.8rem] text-[var(--text)]/78">
              {CARD_SUMMARIES[service.slug] ?? service.shortDesc}
            </span>
          </div>
        </div>

        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all ${
            active
              ? "border-[var(--blue)] bg-[var(--blue)] text-[#F7F9F6]"
              : "border-[var(--line)] bg-[var(--bg2)] text-[var(--mute)] group-hover:border-[var(--blue)] group-hover:text-[var(--text)]"
          }`}
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>
    );
  };

  const getCurveYs = (count: number) => {
    if (count <= 1) return [137];
    if (count === 2) return [68, 206];
    if (count === 3) return [39, 137, 235];
    const start = 28;
    const end = 246;
    return Array.from({ length: count }, (_, idx) =>
      Math.round(start + ((end - start) * idx) / (count - 1))
    );
  };
  const leftYs = getCurveYs(leftServices.length);
  const rightYs = getCurveYs(rightServices.length);

  return (
    <div className="mt-8 sm:mt-12">
      {/* MOBILE & TABLET VERTICAL TREE (< lg) */}
      <div className="lg:hidden">
        {/* Compact Parent Node */}
        <div
          className="center-hub-surface mx-auto flex w-max max-w-full items-center gap-3 rounded-full border px-5 py-2.5"
        >
          <BrandMark size={28} />
          <div className="leading-none">
            <span className="block text-[0.92rem] font-bold tracking-[0.06em] text-[var(--text)]">
              ZENTRIX
            </span>
            <span className="block text-[0.48rem] font-medium tracking-[0.2em] text-[var(--mute)]">
              GLOBAL TECHNOLOGIES
            </span>
          </div>
        </div>

        {/* Vertical connector stem */}
        <div
          aria-hidden="true"
          className="mx-auto h-5 w-[2px]"
          style={{ background: "var(--grad)" }}
        />

        {/* Expandable service accordion (mobile & tablet only) */}
        <div className="flex flex-col gap-3">
          {items.map((service, idx) => {
            const isOpen = idx === mobileExpanded;
            const panelId = `mobile-service-panel-${service.slug}`;
            return (
              <div key={service.slug} className="overflow-hidden rounded-2xl">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => {
                    setMobileExpanded(isOpen ? null : idx);
                    setActiveIndex(idx);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 border px-4 py-3.5 text-left transition-all duration-200 ${
                    isOpen
                      ? "glass-service-card-active rounded-t-2xl border-b-0"
                      : "glass-service-card rounded-2xl"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${
                        isOpen
                          ? "service-icon-active"
                          : `service-icon-idle ${(CARD_ACCENTS[service.slug] ?? DEFAULT_ACCENT).bg} ${(CARD_ACCENTS[service.slug] ?? DEFAULT_ACCENT).icon}`
                      }`}
                    >
                      {ICON_MAP[service.iconName] ?? ICON_MAP.MonitorCode}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-[0.94rem] font-semibold text-[var(--text)]">
                        {service.name}
                      </span>
                      <span className="block truncate text-[0.78rem] text-[var(--text)]/78">
                        {CARD_SUMMARIES[service.slug] ?? service.shortDesc}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 border-[var(--blue)] bg-[var(--blue)] text-[#F7F9F6]"
                        : "border-[var(--line)] bg-[var(--bg2)] text-[var(--mute)]"
                    }`}
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="glass-service-panel rounded-b-2xl border border-t-0 px-4 pb-5 pt-4"
                  >
                    <p className="text-[0.88rem] font-medium leading-relaxed text-[var(--mute)]">
                      {service.shortDesc}
                    </p>

                    <div className="mb-2 mt-3.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--cyan)]">
                      What&apos;s Included
                    </div>
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {service.subServices.map((sub) => (
                        <li
                          key={sub}
                          className="glass-service-chip group/chip flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[0.88rem] font-semibold text-[var(--text)]"
                        >
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--blue)]/15 text-[var(--cyan)] transition-transform duration-200 group-hover/chip:scale-110">
                            <Check className="h-3 w-3" strokeWidth={2.75} />
                          </span>
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/services/${service.slug}`}
                      className="group mt-4 inline-flex items-center gap-1.5 text-[0.88rem] font-bold text-[var(--cyan)] hover:underline"
                    >
                      View {service.name} Details <HoverArrow />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* DESKTOP RADIAL 3-COLUMN ECOSYSTEM (lg+) */}
      <div className="relative hidden items-center lg:grid lg:grid-cols-[1fr_340px_1fr]">
        {/* Left 3 Services */}
        <div className="relative z-10 flex flex-col gap-5">
          {leftServices.map((s, i) => renderDesktopCard(s, i, "left"))}
        </div>

        {/* Center Hub + Curved SVG Connectors */}
        <div className="relative flex flex-col items-center justify-center">
          <svg
            className="pointer-events-none h-[274px] w-full"
            viewBox="0 0 340 274"
            fill="none"
            aria-hidden="true"
          >
            {/* Left curves: from (0, y) to center circle edge (74, 137) */}
            {leftYs.map((y, idx) => {
              const active = idx === hoveredIndex;
              const d =
                y === 137
                  ? "M 0 137 L 74 137"
                  : `M 0 ${y} C 42 ${y}, 34 137, 74 137`;
              return (
                <path
                  key={`l-${idx}`}
                  d={d}
                  stroke="var(--line)"
                  strokeWidth={active ? 2.2 : 1.5}
                  className={active ? "tree-path-active" : "transition-colors"}
                />
              );
            })}

            {/* Right curves: from center circle edge (266, 137) to (340, y) */}
            {rightYs.map((y, idx) => {
              const serviceIdx = idx + splitAt;
              const active = serviceIdx === hoveredIndex;
              const d =
                y === 137
                  ? "M 266 137 L 340 137"
                  : `M 266 137 C 306 137, 298 ${y}, 340 ${y}`;
              return (
                <path
                  key={`r-${idx}`}
                  d={d}
                  stroke="var(--line)"
                  strokeWidth={active ? 2.2 : 1.5}
                  className={active ? "tree-path-active" : "transition-colors"}
                />
              );
            })}
          </svg>

          {/* Center Circular Brand Node */}
          <div className="center-hub-outer-ring absolute flex h-[206px] w-[206px] items-center justify-center rounded-full border border-dashed p-3">
            {/* Dark-mode subtle ambient radial shine behind hub */}
            <span
              aria-hidden="true"
              className="show-in-dark pointer-events-none absolute -inset-5 -z-10 rounded-full opacity-55 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,200,255,0.28) 0%, rgba(23,107,255,0.28) 45%, rgba(135,75,255,0.18) 75%, transparent 100%)",
              }}
            />
            <div className="center-hub-surface relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full border text-center">
              {/* Subtle top specular shine in dark mode */}
              <span
                aria-hidden="true"
                className="show-in-dark pointer-events-none absolute -top-10 left-1/2 h-20 w-36 -translate-x-1/2 rounded-full opacity-45 blur-md"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,200,255,0.55), transparent 70%)",
                }}
              />
              <BrandMark size={46} />
              <span className="mt-1.5 text-[1rem] font-bold tracking-[0.06em] text-[var(--text)]">
                ZENTRIX
              </span>
              <span className="text-[0.5rem] font-medium tracking-[0.18em] text-[var(--mute)]">
                GLOBAL TECHNOLOGIES
              </span>
            </div>
          </div>
        </div>

        {/* Right Services */}
        <div className="relative z-10 flex flex-col gap-5">
          {rightServices.map((s, i) => renderDesktopCard(s, i + splitAt, "right"))}
        </div>
      </div>

      {/* Downward Edge Ending With Arrowhead — animates only when a division is hovered */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto hidden flex-col items-center lg:-mt-8 lg:flex"
      >
        <svg
          width="24"
          height="64"
          viewBox="0 0 24 64"
          fill="none"
          className="block"
        >
          <path
            d="M12 0 V56"
            stroke="var(--line)"
            strokeWidth={hoveredIndex !== null ? 2.2 : 1.5}
            className={
              hoveredIndex !== null ? "tree-path-active" : "transition-colors"
            }
          />
          <path
            d="M6 50 L12 58 L18 50"
            stroke={hoveredIndex !== null ? "var(--violet)" : "var(--line)"}
            strokeWidth={hoveredIndex !== null ? 2.4 : 1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-colors ${
              hoveredIndex !== null ? "service-arrow-active" : ""
            }`}
          />
        </svg>
      </div>

      {/* Distinct Active Service Summary Bar (Desktop lg+) */}
      <div
        id="service-detail-panel"
        aria-live="polite"
        className="glass-service-panel glass-service-panel-hover hidden items-center gap-8 rounded-2xl border px-8 py-6 lg:grid lg:grid-cols-[0.72fr_1.28fr]"
      >
        <div>
          <div className="mb-1 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-[var(--cyan)]">
            Selected Division
          </div>
          <div className="flex items-center gap-2">
            <span className="scale-90 text-[var(--cyan)]">
              {ICON_MAP[selected.iconName]}
            </span>
            <h3 className="text-[1.04rem] font-semibold tracking-[-0.01em] text-[var(--text)] sm:text-[1.08rem]">
              {selected.name}
            </h3>
          </div>
          <p className="mt-1.5 max-w-xs text-[0.86rem] font-medium leading-snug text-[var(--mute)] sm:text-[0.88rem]">
            {selected.shortDesc}
          </p>
        </div>

        <div className="lg:border-l lg:border-[var(--line)] lg:pl-8">
          <div className="mb-3 text-[0.78rem] font-bold uppercase tracking-[0.18em] text-[var(--cyan)]">
            What&apos;s Included
          </div>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
            {selected.subServices.map((sub) => (
              <li
                key={sub}
                className="glass-service-chip group/chip flex items-center gap-3 rounded-xl border px-4 py-3 text-[0.95rem] font-semibold text-[var(--text)] sm:px-4.5 sm:py-3.5 sm:text-[1rem]"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--blue)]/15 text-[var(--cyan)] transition-transform duration-200 group-hover/chip:scale-110">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                </span>
                <span>{sub}</span>
              </li>
            ))}
          </ul>

          {/* Touch-device detail link so mobile users can both preview and navigate */}
          <Link
            href={`/services/${selected.slug}`}
            className="group mt-4 inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[var(--cyan)] hover:underline lg:hidden"
          >
            View {selected.name} Details <HoverArrow />
          </Link>
        </div>
      </div>
    </div>
  );
}
