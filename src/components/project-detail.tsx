import Link from "next/link";
import type { Project } from "@/content/projects";
import { StageColumn } from "@/components/stage-column";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <article>
      <div className="mb-8 space-y-3 border-b border-ink/15 pb-8">
        <Link
          href="/"
          className="inline-block text-[0.72rem] tracking-[-0.01em] text-ink/45 transition-opacity duration-200 hover:opacity-60"
        >
          ← Projects
        </Link>

        <div className="space-y-2">
          <p className="text-[0.72rem] tracking-[-0.01em] text-ink/40">
            {project.index}
          </p>
          <h1 className="text-[1.65rem] font-medium leading-tight tracking-[-0.03em] text-ink sm:text-[2rem]">
            {project.title}
          </h1>
        </div>
      </div>

      <div className="overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:thin]">
        <div
          className={
            project.layout === "cad"
              ? "grid min-w-[640px] grid-cols-2 items-start gap-0 lg:min-w-0"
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
    </article>
  );
}
