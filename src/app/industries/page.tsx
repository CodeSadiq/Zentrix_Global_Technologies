import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { INDUSTRIES } from "@/frontend/data";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Practical software, websites, and internal tools tailored for Education, Healthcare, Real Estate, Retail & Commerce, Manufacturing, and Startups & SMEs.",
};

export default function IndustriesPage() {

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
        <div className="max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Link
              href="/#industries"
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#5B5B55] transition-colors hover:text-[#0C0C0C]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>
            <span aria-hidden="true" className="text-[#CFCAB9]">
              /
            </span>
            <span className="inline-block rounded-full bg-[#0C0C0C] px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#C8F03C]">
              Industries We Serve
            </span>
          </div>

          <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0C0C0C]">
            Industries We Serve.
          </h1>
          <p className="mt-4 max-w-2xl text-[1.02rem] font-medium leading-relaxed text-[#5B5B55]">
            Practical websites, internal tools, and software systems tailored to
            how each business operates. Select an industry to view details and
            example projects.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-[#CFCAB9] md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, idx) => (
            <article
              id={ind.slug}
              key={ind.slug}
              className="flex flex-col border-b border-[#CFCAB9] py-8 md:pr-8 lg:px-6"
            >
              <span className="inline-flex h-8 w-11 items-center justify-center rounded-full bg-[#0C0C0C] font-display text-[0.8rem] font-bold tabular-nums text-[#C8F03C]">
                0{idx + 1}
              </span>
              <h2 className="mt-4 font-display text-[1.3rem] font-bold uppercase tracking-[-0.01em] text-[#0C0C0C]">
                {ind.name}
              </h2>
              <p className="mt-2 text-[0.94rem] font-medium leading-relaxed text-[#5B5B55]">
                {ind.summary}
              </p>
              <ul className="mt-4 space-y-2 text-[0.9rem] font-semibold text-[#0C0C0C]">
                {ind.solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F28A2E]" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
                <Link
                  href={`/industries/${ind.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#0C0C0C] px-4 py-2 text-[0.82rem] font-semibold text-white transition-colors hover:bg-[#1E1E1E]"
                >
                  <span>View Details</span>
                  <span className="inline-block text-[#C8F03C] transition-transform duration-200 group-hover:-rotate-45">
                    →
                  </span>
                </Link>
                <Link
                  href="/#contact"
                  className="text-[0.84rem] font-bold text-[#5B5B55] hover:text-[#0C0C0C] hover:underline"
                >
                  Contact
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
