import type { Project } from "@/content/projects";
import { StageColumn } from "@/components/stage-column";

type ProjectRowProps = {
  project: Project;
  showDivider?: boolean;
};

export function ProjectRow({ project, showDivider = false }: ProjectRowProps) {
  return (
    <section aria-labelledby={`project-${project.id}`}>
      <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-2 sm:mb-6">
        <p
          id={`project-${project.id}`}
          className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink"
        >
          {project.index}
        </p>
        <span className="text-ink/40" aria-hidden="true">
          /
        </span>
        <h2 className="text-[1.05rem] font-bold uppercase tracking-[0.14em] text-ink sm:text-[1.15rem]">
          {project.title}
        </h2>
      </div>

      <div className="overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:thin]">
        <div className="grid min-w-[960px] grid-cols-4 items-start gap-0 border-l border-t border-line lg:min-w-0">
          {project.stages.map((stage) => (
            <StageColumn key={`${project.id}-${stage.number}`} stage={stage} />
          ))}
        </div>
      </div>

      {showDivider ? (
        <div className="mt-10 border-t border-line sm:mt-12" aria-hidden="true" />
      ) : null}
    </section>
  );
}
