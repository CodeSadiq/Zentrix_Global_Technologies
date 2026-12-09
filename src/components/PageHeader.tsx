import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  backHref?: string;
  backLabel?: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  centered?: boolean;
}

export function PageHeader({
  backHref = "/",
  backLabel = "Back to Home",
  eyebrow,
  title,
  description,
  centered = false,
}: PageHeaderProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      <div
        className={`mb-5 flex flex-wrap items-center gap-3 ${
          centered ? "justify-center" : ""
        }`}
      >
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-[var(--mute)] transition-colors hover:text-[var(--cyan)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{backLabel}</span>
        </Link>
        <span aria-hidden="true" className="text-[var(--line)]">
          /
        </span>
        <span className="text-[0.74rem] font-extrabold uppercase tracking-[0.2em] text-[var(--cyan)]">
          {eyebrow}
        </span>
      </div>

      <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--text)]">
        {title}
      </h1>

      {description && (
        <p
          className={`mt-4 max-w-2xl text-[1.04rem] font-medium leading-relaxed text-[var(--mute)] ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
