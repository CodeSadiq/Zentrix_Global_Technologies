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
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={backHref}
          className="group inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[var(--mute)] transition-colors hover:text-[var(--cyan)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1" />
          <span>{backLabel}</span>
        </Link>
        {!centered && (
          <span className="text-[0.74rem] font-bold uppercase tracking-[0.2em] text-[var(--cyan)]">
            {eyebrow}
          </span>
        )}
      </div>

      <div className={centered ? "text-center" : ""}>
        {centered && (
          <div className="mb-2.5 text-[0.76rem] font-bold uppercase tracking-[0.2em] text-[var(--cyan)]">
            {eyebrow}
          </div>
        )}

        <h1 className="text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--text)]">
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
    </div>
  );
}
