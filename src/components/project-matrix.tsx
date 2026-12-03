import type { Project } from "@/content/projects";
import { ProjectRow } from "@/components/project-row";

type ProjectMatrixProps = {
  projects: Project[];
};

/** Browseable project list: expand to STL / process / drawings matrix. */
export function ProjectMatrix({ projects }: ProjectMatrixProps) {
  return (
    <div className="flex flex-col">
      {projects.map((project) => (
        <ProjectRow key={project.id} project={project} />
      ))}
    </div>
  );
}
