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

  const badgeBg = isCompleted
    ? "bg-[#C8F03C] text-[#0C0C0C]"
    : isDelayed
    ? "bg-[#E0B64A] text-[#0C0C0C]"
    : "bg-[#F28A2E] text-[#0C0C0C]";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col gap-3 rounded-[28px] border border-[#2B2B2B] bg-[#161616] p-[18px] transition-transform duration-300 hover:-translate-y-1.5 hover:border-[#C8F03C]/60"
    >
      <div
        className="aspect-video overflow-hidden rounded-[14px] bg-[#0C0C0C]"
        style={{
          backgroundImage: project.thumbnailUrl
            ? `url(${project.thumbnailUrl})`
            : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {!project.thumbnailUrl && (
          <div className="grid h-full w-full place-items-center text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[#9B9B96]">
            {project.title}
          </div>
        )}
      </div>

      <span
        className={`self-start rounded-full px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.1em] ${badgeBg}`}
      >
        {displayStatus}
      </span>

      <h3 className="font-display text-[1.2rem] font-semibold leading-snug text-white group-hover:text-[#C8F03C]">
        {project.title}
      </h3>

      <p className="text-[0.9rem] leading-relaxed text-[#9B9B96]">
        {project.shortDescription}
      </p>

      <div className="mt-auto pt-1">
        {isCompleted ? (
          <div className="rounded-[14px] bg-[#F2EFE6] px-4 py-3 text-center text-[0.86rem] font-bold tracking-[0.06em] text-[#0C0C0C]">
            ✓ PROJECT COMPLETED
          </div>
        ) : isDelayed ? (
          <div className="rounded-[14px] bg-[#F2EFE6] px-4 py-3 text-center text-[0.82rem] font-bold tracking-[0.06em] text-[#B45309]">
            AWAITING UPDATE
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {[
              {
                label: "DAYS",
                value: remaining ? String(remaining.days).padStart(2, "0") : "--",
              },
              {
                label: "HRS",
                value: remaining ? String(remaining.hours).padStart(2, "0") : "--",
              },
              {
                label: "MIN",
                value: remaining ? String(remaining.minutes).padStart(2, "0") : "--",
              },
              {
                label: "SEC",
                value: remaining ? String(remaining.seconds).padStart(2, "0") : "--",
              },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-[14px] bg-[#F2EFE6] px-1 py-2.5 text-center"
              >
                <b className="block font-display text-[1.35rem] font-bold leading-[1.1] tabular-nums text-[#0C0C0C]">
                  {unit.value}
                </b>
                <span className="text-[0.6rem] font-semibold tracking-[0.12em] text-[#5B5B55]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-3 text-[0.78rem] text-[#9B9B96]">
          Expected{" "}
          {new Date(project.expectedCompletionDate).toLocaleDateString(
            "en-US",
            { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }
          )}
        </div>
      </div>
    </Link>
  );
}
