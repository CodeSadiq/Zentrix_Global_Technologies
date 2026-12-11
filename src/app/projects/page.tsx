import type { Metadata } from "next";
import { getProjects } from "@/backend/services/store";
import { ProjectCard } from "@/frontend/components/ProjectCard";
import { PageHeader } from "@/frontend/components/PageHeader";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore ongoing and completed technology projects by Zentrix Global Technologies with live delivery countdowns.",
};

export default async function ProjectsPage() {
  const projects = await getProjects(true);

  return (
    <div className="mx-auto w-full max-w-[1280px] px-5 py-14 sm:px-6 lg:py-20">
      <div className="max-w-3xl">
        <PageHeader
          eyebrow="Project Portfolio"
          title="Featured Projects."
          description="Ongoing and delivered builds with live delivery countdowns connected to our engineering schedule."
        />
      </div>

      {projects.length === 0 ? (
        <div className="mt-12 border-t border-[var(--line)] pt-10 text-center text-[var(--mute)]">
          No published projects yet. Publish projects from the Admin Dashboard.
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
