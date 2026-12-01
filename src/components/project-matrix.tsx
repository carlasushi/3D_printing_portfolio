import type { Project } from "@/content/projects";
import { ProjectRow } from "@/components/project-row";

type ProjectMatrixProps = {
  projects: Project[];
};

export function ProjectMatrix({ projects }: ProjectMatrixProps) {
  return (
    <div className="mt-10 flex flex-col gap-10 sm:mt-14 sm:gap-12">
      {projects.map((project, index) => (
        <ProjectRow
          key={project.id}
          project={project}
          showDivider={index < projects.length - 1}
        />
      ))}
    </div>
  );
}
