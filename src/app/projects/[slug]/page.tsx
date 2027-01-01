import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Star } from "lucide-react";
import { getProjectBySlug, getReviews } from "@/backend/services/store";
import { ProjectCard } from "@/frontend/components/ProjectCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project || !project.published) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, reviews] = await Promise.all([
    getProjectBySlug(slug),
    getReviews(true),
  ]);

  if (!project || !project.published) {
    notFound();
  }

  const projectReviews = reviews.filter((r) => r.projectId === project.id);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-[36px] bg-[#F2EFE6] px-6 py-10 text-[#0C0C0C] sm:px-10 lg:px-14 lg:py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-1.5 text-[0.88rem] font-semibold text-[#5B5B55] transition-colors hover:text-[#0C0C0C]"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1" />
                <span>All Projects</span>
              </Link>
              <span aria-hidden="true" className="text-[#CFCAB9]">
                /
              </span>
              <span className="inline-block rounded-full bg-[#0C0C0C] px-3 py-1 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#C8F03C]">
                Project Details
              </span>
            </div>

            <h1 className="font-display text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0C0C0C]">
              {project.title}
            </h1>

            {project.overview && (
              <p className="mt-4 max-w-2xl text-[1.02rem] font-medium leading-relaxed text-[#5B5B55]">
                {project.overview}
              </p>
            )}

            {project.liveUrl && (
              <div className="mt-6">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn k"
                >
                  <span>Visit Live Website</span>
                  <i>→</i>
                </a>
              </div>
            )}

            <div className="mt-10 border-t border-[#CFCAB9] pt-8">
              <h2 className="font-display text-[1.15rem] font-bold text-[#0C0C0C]">
                Services Used
              </h2>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {project.servicesUsed.map((service) => (
                  <span
                    key={service}
                    className="rounded-full border border-[#CFCAB9] bg-[#E6E2D7] px-4 py-1.5 text-[0.86rem] font-semibold text-[#0C0C0C]"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            {project.timeline.length > 0 && (
              <div className="mt-10 border-t border-[#CFCAB9] pt-8">
                <h2 className="font-display text-[1.15rem] font-bold text-[#0C0C0C]">
                  Project Timeline
                </h2>
                <div className="mt-4 divide-y divide-[#CFCAB9] border-y border-[#CFCAB9]">
                  {project.timeline.map((step) => (
                    <div
                      key={step.phase}
                      className="flex items-center justify-between py-4"
                    >
                      <div>
                        <span className="text-[0.74rem] font-extrabold uppercase tracking-wider text-[#5B5B55]">
                          {step.phase}
                        </span>
                        <div className="font-bold text-[#0C0C0C]">
                          {step.label}
                        </div>
                      </div>
                      <span className="rounded-full border border-[#CFCAB9] bg-[#E6E2D7] px-3 py-1 text-[0.78rem] font-semibold text-[#0C0C0C]">
                        {step.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-10 border-t border-[#CFCAB9] pt-8">
              <h2 className="font-display text-[1.15rem] font-bold text-[#0C0C0C]">
                Customer Review
              </h2>
              {projectReviews.length === 0 ? (
                <p className="mt-2 text-[0.94rem] font-medium text-[#5B5B55]">
                  No approved customer review has been published for this
                  project yet.
                </p>
              ) : (
                <div className="mt-4 divide-y divide-[#CFCAB9]">
                  {projectReviews.map((review) => (
                    <div key={review.id} className="py-4">
                      <div className="mb-2 flex gap-1 text-[#F28A2E]">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            className={`h-4 w-4 ${
                              idx < review.rating ? "fill-current" : "opacity-25"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="font-medium text-[#0C0C0C]">
                        &ldquo;{review.reviewText}&rdquo;
                      </p>
                      <div className="mt-2.5 text-[0.86rem] font-bold text-[#5B5B55]">
                        — {review.customerName}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <ProjectCard project={project} />
          </div>
        </div>
      </div>
    </div>
  );
}
