import type { Project } from "@/content/projects";
import { OtherProjectsCard } from "@/components/other-projects-card";
import { ProjectCard } from "@/components/project-card";

type ProjectGridProps = {
  projects: Project[];
};

/** Catalog grid — Perimeter shop layout adapted to portfolio projects. */
export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
      <OtherProjectsCard />
    </div>
  );
}
