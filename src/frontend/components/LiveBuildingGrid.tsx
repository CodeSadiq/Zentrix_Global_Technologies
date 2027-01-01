"use client";

import React from "react";
import { ProjectItem } from "@/types";
import { ProjectCard } from "./ProjectCard";

export function LiveBuildingGrid({ projects }: { projects: ProjectItem[] }) {
  if (projects.length === 0) {
    return (
      <div className="mt-12 rounded-[28px] border border-dashed border-[#2B2B2B] p-10 text-center text-[#9B9B96]">
        No active builds yet. Add projects from the Admin Portal.
      </div>
    );
  }

  return (
    <div className="mt-12 grid grid-cols-1 gap-5 text-left lg:grid-cols-3">
      {projects.slice(0, 6).map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
