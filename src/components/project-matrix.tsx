import type { Project } from "@/content/projects";
import { ProjectRow } from "@/components/project-row";

type ProjectMatrixProps = {
  projects: Project[];
};

/** Browseable project list: collapsed teasers, expand into INPUT → PROCESS → OUTPUT. */
export function ProjectMatrix({ projects }: ProjectMatrixProps) {
  return (
    <div className="mt-10 flex flex-col sm:mt-14">
      {projects.map((project) => (
        <ProjectRow key={project.id} project={project} />
      ))}
    </div>
  );
}
