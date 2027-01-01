import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/frontend/components/PageHeader";
import { HoverArrow } from "@/frontend/components/HoverArrow";

export const metadata: Metadata = {
  title: "Smart Solutions",
  description:
    "Smart home automation, smart lighting, smart security, and connected IoT ecosystems by Gentrix Global Technologies.",
};

export default function SmartSolutionsPage() {
  const capabilities = [
    {
      title: "Smart Lighting",
      desc: "Automated scenes, occupancy sensing, and energy-efficient lighting schedules.",
    },
    {
      title: "Smart Security",
      desc: "Intelligent access control, perimeter alerts, and unified camera monitoring.",
    },
    {
      title: "Home Automation",
      desc: "Climate, shading, and appliance orchestration from one reliable interface.",
    },
    {
      title: "Connected Devices & IoT",
      desc: "Custom sensor networks and local-first hubs built for stability and privacy.",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <PageHeader
          backHref="/#services"
          backLabel="All Services"
          eyebrow="Smart Home & IoT"
          title="Connected Spaces, Engineered for Reliability."
          description="From residential automation to commercial IoT telemetry, we design connected environments that are intuitive, secure, and dependable."
        />
      </div>

      <div className="mt-12 grid grid-cols-1 border-t border-[var(--line)] sm:grid-cols-2">
        {capabilities.map((cap, idx) => (
          <div
            key={cap.title}
            className={`border-b border-[var(--line)] py-8 sm:px-6 ${
              idx % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0"
            }`}
          >
            <h2 className="text-[1.22rem] font-extrabold text-[var(--text)]">
              {cap.title}
            </h2>
            <p className="mt-2 font-medium text-[var(--mute)]">{cap.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Link
          href="/contact"
          className="btn-primary group inline-flex items-center gap-1.5 rounded-full px-7 py-3.5 text-[0.95rem] font-bold"
        >
          Plan Your Smart Installation <HoverArrow />
        </Link>
      </div>
    </div>
  );
}
