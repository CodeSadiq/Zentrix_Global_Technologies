"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ProjectItem } from "@/lib/types";

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function calculateRemaining(isoDate: string): TimeParts {
  const diff = new Date(isoDate).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const day = 86_400_000;
  const hour = 3_600_000;
  const min = 60_000;
  return {
    days: Math.floor(diff / day),
    hours: Math.floor((diff % day) / hour),
    minutes: Math.floor((diff % hour) / min),
    seconds: Math.floor((diff % min) / 1000),
    expired: false,
  };
}

export function ProjectCard({ project }: { project: ProjectItem }) {
  const [remaining, setRemaining] = useState<TimeParts | null>(null);

  useEffect(() => {
    if (project.status === "Completed") return;
    const raf = requestAnimationFrame(() => {
      setRemaining(calculateRemaining(project.expectedCompletionDate));
    });
    const timer = setInterval(() => {
      setRemaining(calculateRemaining(project.expectedCompletionDate));
    }, 1000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
    };
  }, [project.expectedCompletionDate, project.status]);

  const isCompleted = project.status === "Completed";
  const isDelayed =
    !isCompleted &&
    (project.status === "Delayed" || Boolean(remaining?.expired));

  const displayStatus = isCompleted
    ? "Completed"
    : isDelayed
    ? "Delayed"
    : project.status;

  const badgeStyle = isCompleted
    ? "bg-emerald-400/20 text-emerald-100 border border-emerald-300/30"
    : isDelayed
    ? "bg-amber-400/20 text-amber-100 border border-amber-300/30"
    : project.status === "On Hold"
    ? "bg-white/15 text-white/90 border border-white/25"
    : "bg-white/20 text-white border border-white/30";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-[18px] border border-[var(--blue)]/30 bg-[var(--card)] shadow-[0_10px_30px_rgba(23,107,255,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--blue)]"
    >
      <div
        className="grid h-[175px] place-items-center text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[var(--mute)]"
        style={{
          background: project.thumbnailUrl
            ? `url(${project.thumbnailUrl}) center/cover no-repeat`
            : "linear-gradient(135deg, rgba(23,107,255,0.32), rgba(135,75,255,0.32))",
        }}
      >
        {!project.thumbnailUrl && <span>Project Thumbnail</span>}
      </div>

      <div
        className="flex flex-1 flex-col gap-2.5 p-5 text-white"
        style={{
          background:
            "radial-gradient(circle at 28% 18%, #256ce0 0%, #0c2f7a 48%, #050B18 100%)",
        }}
      >
        <span
          className={`self-start rounded-full px-3 py-1 text-[0.72rem] font-bold ${badgeStyle}`}
        >
          {displayStatus}
        </span>

        <h3 className="text-[1.08rem] font-bold text-white group-hover:text-cyan-200">
          {project.title}
        </h3>

        <p className="text-[0.9rem] font-medium text-blue-100/90">
          {project.shortDescription}
        </p>

        {/* Live Countdown Timer */}
        <div className="mt-auto pt-3">
          <div className="mb-2 flex items-center justify-between text-[0.68rem] font-bold uppercase tracking-[0.12em] text-blue-200/90">
            <span className="inline-flex items-center gap-1.5">
              {!isCompleted && !isDelayed && (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00C8FF]" />
              )}
              {isCompleted
                ? "Delivery Status"
                : isDelayed
                ? "Schedule Status"
                : "Time Remaining"}
            </span>
            <span className="font-semibold normal-case tracking-normal text-blue-100/80">
              Due{" "}
              {new Date(project.expectedCompletionDate).toLocaleDateString(
                "en-US",
                { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }
              )}
            </span>
          </div>

          {isCompleted ? (
            <div className="rounded-xl bg-white px-4 py-3 text-center shadow-sm">
              <b className="block text-[0.95rem] font-extrabold tracking-[0.06em] text-emerald-600">
                ✓ PROJECT COMPLETED
              </b>
            </div>
          ) : isDelayed ? (
            <div className="rounded-xl bg-white px-4 py-3 text-center shadow-sm">
              <b className="block text-[0.88rem] font-extrabold tracking-[0.06em] text-amber-600">
                AWAITING SCHEDULE UPDATE
              </b>
            </div>
          ) : (
            <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 shadow-sm">
              {[
                { label: "DAYS", value: remaining ? String(remaining.days).padStart(2, "0") : "--" },
                { label: "HRS", value: remaining ? String(remaining.hours).padStart(2, "0") : "--" },
                { label: "MIN", value: remaining ? String(remaining.minutes).padStart(2, "0") : "--" },
                { label: "SEC", value: remaining ? String(remaining.seconds).padStart(2, "0") : "--" },
              ].map((unit, idx) => (
                <React.Fragment key={unit.label}>
                  <div className="flex-1 text-center">
                    <b className="block text-[1.22rem] font-extrabold leading-none tabular-nums text-[#0F172A]">
                      {unit.value}
                    </b>
                    <span className="mt-1 block text-[0.58rem] font-bold tracking-[0.14em] text-[#64748B]">
                      {unit.label}
                    </span>
                  </div>
                  {idx < 3 && (
                    <span
                      aria-hidden="true"
                      className="pb-3 text-[1.05rem] font-extrabold text-[#94A3B8]"
                    >
                      :
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
