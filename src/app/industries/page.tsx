import type { Metadata } from "next";
import Link from "next/link";
import { INDUSTRIES } from "@/frontend/data";
import { PageHeader } from "@/frontend/components/PageHeader";
import { HoverArrow } from "@/frontend/components/HoverArrow";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Tailored technology solutions for Education, Healthcare, Real Estate, Retail, Manufacturing, and Enterprise.",
};

export default function IndustriesPage() {
  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <PageHeader
          eyebrow="Industries We Serve"
          title="Technology Across Industries."
          description="We adapt software, AI, smart automation, and infrastructure to the operational realities of each sector."
        />
      </div>

      <div className="mt-12 grid grid-cols-1 border-t border-[var(--line)] md:grid-cols-2 lg:grid-cols-3">
        {INDUSTRIES.map((ind) => (
          <article
            id={ind.slug}
            key={ind.slug}
            className="flex flex-col border-b border-[var(--line)] py-8 md:pr-8 lg:px-6"
          >
            <h2 className="text-[1.25rem] font-extrabold text-[var(--text)]">
              {ind.name}
            </h2>
            <p className="mt-2 text-[0.94rem] font-medium text-[var(--mute)]">
              {ind.summary}
            </p>
            <ul className="mt-4 space-y-2 text-[0.9rem] font-semibold text-[var(--text)]/85">
              {ind.solutions.map((sol) => (
                <li key={sol} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cyan)]" />
                  <span>{sol}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="group mt-5 inline-flex items-center gap-1.5 self-start text-[0.9rem] font-bold text-[var(--cyan)] hover:underline"
            >
              Discuss {ind.name} Solutions <HoverArrow />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
