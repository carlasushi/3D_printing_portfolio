import Link from "next/link";
import type { Project } from "@/content/projects";
import { ProjectSection } from "@/components/project-section";
import { StageColumn } from "@/components/stage-column";
import { StageNarrativeBlock } from "@/components/stage-narrative";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const hasSections = Boolean(project.sections?.length);

  return (
    <article>
      <div className="mb-8 space-y-3">
        <Link
          href="/"
          className="inline-block font-mono text-[0.95rem] uppercase tracking-[0.12em] text-ink/45 transition-opacity duration-200 hover:opacity-60 sm:text-[1rem]"
        >
          ← Projects
        </Link>

        <div className="space-y-2">
          <h1 className="font-mono text-[1.65rem] font-bold uppercase leading-tight tracking-[0.12em] text-ink sm:text-[2rem]">
            {project.title}
          </h1>
          {project.teaser ? (
            <p className="font-mono text-[0.95rem] uppercase tracking-[0.08em] text-ink/70 sm:text-[1rem]">
              {project.teaser}
            </p>
          ) : null}
          {project.series ? (
            <p className="font-mono text-[0.78rem] uppercase tracking-[0.06em] text-ink/45">
              {project.series}
            </p>
          ) : null}
        </div>

        {project.intro ? (
          <div className="max-w-[40rem] pt-3">
            <StageNarrativeBlock narrative={project.intro} />
          </div>
        ) : null}
      </div>

      {hasSections ? (
        <div className="border-b border-ink">
          {project.sections!.map((section) => (
            <ProjectSection
              key={section.id}
              projectId={project.id}
              section={section}
            />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:thin]">
          <div
            className={
              project.layout === "cad"
                ? "grid min-w-[640px] grid-cols-1 items-start gap-0 md:grid-cols-[1.35fr_1fr] lg:min-w-0"
                : "grid min-w-[820px] grid-cols-[1fr_1.45fr_1fr] items-start gap-0 lg:min-w-0"
            }
          >
            {project.stages.map((stage) => (
              <StageColumn
                key={`${project.id}-${stage.number}`}
                stage={stage}
              />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
