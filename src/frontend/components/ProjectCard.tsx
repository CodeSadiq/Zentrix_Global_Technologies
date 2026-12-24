"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ProjectItem } from "@/types";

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

  const statusDotColor = isCompleted
    ? "bg-sky-300"
    : isDelayed
    ? "bg-amber-400"
    : "bg-emerald-300";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="project-card-shell group flex flex-col overflow-hidden rounded-[18px] border transition-all duration-200 hover:-translate-y-1 hover:border-[var(--blue)]"
    >
      <div
        className="relative grid h-[175px] place-items-center text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-[var(--mute)]"
        style={{
          background: project.thumbnailUrl
            ? `url(${project.thumbnailUrl}) center/cover no-repeat`
            : "var(--bg2)",
        }}
      >
        {!project.thumbnailUrl && <span>Project Thumbnail</span>}
        <span className="project-status-tag absolute right-0 top-0 inline-flex items-center gap-1.5 rounded-bl-xl border-b border-l px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em]">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${statusDotColor} ${
              !isCompleted && !isDelayed ? "animate-pulse" : ""
            }`}
          />
          {displayStatus}
        </span>
      </div>

      <div className="project-card-body flex flex-1 flex-col gap-2.5 p-5">
        <h3 className="text-[1.08rem] font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--blue)]">
          {project.title}
        </h3>

        <p className="text-[0.92rem] font-medium opacity-85 transition-opacity group-hover:opacity-100">
          {project.shortDescription}
        </p>

        {/* Live Countdown Timer */}
        <div className="mt-auto pt-3">
          <div className="mb-2 flex items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.12em] opacity-80 transition-opacity group-hover:opacity-100">
            <span>
              {isCompleted
                ? "Delivery Status"
                : isDelayed
                ? "Schedule Status"
                : "Time Remaining"}
            </span>
            <span className="font-normal normal-case tracking-normal">
              Due{" "}
              {new Date(project.expectedCompletionDate).toLocaleDateString(
                "en-US",
                { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }
              )}
            </span>
          </div>

          {isCompleted ? (
            <div className="project-countdown-box rounded-xl px-4 py-3 text-center">
              <b className="block text-[0.95rem] font-bold tracking-[0.06em] text-[var(--blue)]">
                ✓ PROJECT COMPLETED
              </b>
            </div>
          ) : isDelayed ? (
            <div className="project-countdown-box rounded-xl px-4 py-3 text-center">
              <b className="block text-[0.88rem] font-bold tracking-[0.06em] text-amber-600">
                AWAITING SCHEDULE UPDATE
              </b>
            </div>
          ) : (
            <div className="project-countdown-box flex items-center justify-between rounded-xl px-3 py-2.5">
              {[
                { label: "DAYS", value: remaining ? String(remaining.days).padStart(2, "0") : "--" },
                { label: "HRS", value: remaining ? String(remaining.hours).padStart(2, "0") : "--" },
                { label: "MIN", value: remaining ? String(remaining.minutes).padStart(2, "0") : "--" },
                { label: "SEC", value: remaining ? String(remaining.seconds).padStart(2, "0") : "--" },
              ].map((unit, idx) => (
                <React.Fragment key={unit.label}>
                  <div className="flex-1 text-center">
                    <b className="block text-[1.22rem] font-bold leading-none tabular-nums">
                      {unit.value}
                    </b>
                    <span className="mt-1 block text-[0.58rem] font-semibold tracking-[0.14em] opacity-65">
                      {unit.label}
                    </span>
                  </div>
                  {idx < 3 && (
                    <span
                      aria-hidden="true"
                      className="pb-3 text-[1.05rem] font-bold opacity-45"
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
