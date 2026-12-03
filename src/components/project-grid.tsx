import type { Project } from "@/content/projects";
import { ProjectCard } from "@/components/project-card";

type ProjectGridProps = {
  projects: Project[];
};

/** Catalog grid — Perimeter shop layout adapted to portfolio projects. */
export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
