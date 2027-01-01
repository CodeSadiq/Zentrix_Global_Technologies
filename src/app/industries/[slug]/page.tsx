import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { INDUSTRIES } from "@/frontend/data";
import { getProjects } from "@/backend/services/store";
import { ProjectCard } from "@/frontend/components/ProjectCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = INDUSTRIES.find((i) => i.slug === slug);
  if (!industry) return { title: "Industry Not Found" };
  return {
    title: `${industry.name} Solutions`,
    description: industry.summary,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industryIndex = INDUSTRIES.findIndex((i) => i.slug === slug);
  const industry = INDUSTRIES[industryIndex];
  if (!industry) {
    notFound();
  }

  const projects = await getProjects(true);
  const exampleProjects = projects.filter((p) =>
    p.industries?.includes(industry.slug)
  );

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
        <div className="max-w-3xl">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <Link
              href="/industries"
              className="group inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#5B5B55] transition-colors hover:text-[#0C0C0C]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1" />
              <span>All Industries</span>
            </Link>
            <span aria-hidden="true" className="text-[#CFCAB9]">
              /
            </span>
            <span className="inline-block rounded-full bg-[#0C0C0C] px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#C8F03C]">
              0{industryIndex + 1} · Industry Solutions
            </span>
          </div>

          <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0C0C0C]">
            {industry.name}
          </h1>
          <p className="mt-4 max-w-2xl text-[1.04rem] font-medium leading-relaxed text-[#5B5B55]">
            {industry.summary}
          </p>
        </div>

        {/* What We Build */}
        <div className="mt-10 border-t border-[#CFCAB9] pt-8">
          <h2 className="font-display text-[1.25rem] font-bold text-[#0C0C0C]">
            What We Build for {industry.name}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {industry.solutions.map((sol) => (
              <div
                key={sol}
                className="flex items-center gap-3 rounded-2xl border border-[#CFCAB9] bg-[#E6E2D7] px-4 py-3.5 text-[0.94rem] font-semibold text-[#0C0C0C]"
              >
                <Check
                  className="h-4 w-4 shrink-0 text-[#0C0C0C]"
                  strokeWidth={2.5}
                />
                <span>{sol}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Example Projects */}
        <div className="mt-12 border-t border-[#CFCAB9] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-[1.25rem] font-bold text-[#0C0C0C]">
                Example Projects
              </h2>
              <p className="mt-1 text-[0.92rem] text-[#5B5B55]">
                Real builds delivered for {industry.name.toLowerCase()} teams.
              </p>
            </div>
            <Link href="/#contact" className="btn k">
              <span>Discuss {industry.name} Solutions</span>
              <i>→</i>
            </Link>
          </div>

          {exampleProjects.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-[#CFCAB9] bg-white/60 p-8 text-center text-[0.94rem] text-[#5B5B55]">
              No example projects tagged to {industry.name} yet. Tag any project
              with <strong>{industry.name}</strong> in the Admin Panel to
              feature it here.
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {exampleProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
