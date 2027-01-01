import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Star } from "lucide-react";
import { getProjectBySlug, getReviews } from "@/backend/services/store";
import { ProjectCard } from "@/frontend/components/ProjectCard";
import { PageHeader } from "@/frontend/components/PageHeader";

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
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <PageHeader
            backHref="/projects"
            backLabel="All Projects"
            eyebrow="Project Details"
            title={project.title}
            description={project.overview}
          />

          {project.liveUrl && (
            <div className="mt-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Visit Live Website <i>↗</i>
              </a>
            </div>
          )}

          <div className="mt-10 border-t border-[var(--line)] pt-8">
            <h2 className="text-[1.15rem] font-extrabold text-[var(--text)]">
              Services Used
            </h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {project.servicesUsed.map((service) => (
                <span
                  key={service}
                  className="rounded-full border border-[var(--line)] px-4 py-1.5 text-[0.86rem] font-semibold text-[var(--text)]"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {project.timeline.length > 0 && (
            <div className="mt-10 border-t border-[var(--line)] pt-8">
              <h2 className="text-[1.15rem] font-extrabold text-[var(--text)]">
                Project Timeline
              </h2>
              <div className="mt-4 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {project.timeline.map((step) => (
                  <div
                    key={step.phase}
                    className="flex items-center justify-between py-4"
                  >
                    <div>
                      <span className="text-[0.74rem] font-extrabold uppercase tracking-wider text-[var(--cyan)]">
                        {step.phase}
                      </span>
                      <div className="font-bold text-[var(--text)]">
                        {step.label}
                      </div>
                    </div>
                    <span className="text-[0.84rem] font-semibold text-[var(--mute)]">
                      {step.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 border-t border-[var(--line)] pt-8">
            <h2 className="text-[1.15rem] font-extrabold text-[var(--text)]">
              Customer Review
            </h2>
            {projectReviews.length === 0 ? (
              <p className="mt-2 text-[0.94rem] font-medium text-[var(--mute)]">
                No approved customer review has been published for this project
                yet.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-[var(--line)]">
                {projectReviews.map((review) => (
                  <div key={review.id} className="py-4">
                    <div className="mb-2 flex gap-1 text-[#F59E0B]">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < review.rating ? "fill-current" : "opacity-25"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="font-medium text-[var(--text)]">
                      &ldquo;{review.reviewText}&rdquo;
                    </p>
                    <div className="mt-2.5 text-[0.86rem] font-bold text-[var(--cyan)]">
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
  );
}
