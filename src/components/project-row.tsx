"use client";

import { useState } from "react";
import type { Project } from "@/content/projects";
import { ExpandToggle } from "@/components/expand-toggle";
import { StageColumn } from "@/components/stage-column";

type ProjectRowProps = {
  project: Project;
};

export function ProjectRow({ project }: ProjectRowProps) {
  const [open, setOpen] = useState(Boolean(project.defaultExpanded));
  const panelId = `project-panel-${project.id}`;

  return (
    <section aria-labelledby={`project-${project.id}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="group flex w-full items-start justify-between gap-4 border-t border-line py-5 text-left transition-colors hover:bg-placeholder/40 sm:gap-6 sm:py-6"
      >
        <span className="min-w-0 space-y-2.5">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
            <span
              id={`project-${project.id}`}
              className="text-[0.85rem] font-semibold uppercase tracking-[0.2em] text-ink sm:text-[1rem]"
            >
              {project.index}
            </span>
            <span
              className="text-[1.1rem] text-ink/40 sm:text-[1.25rem]"
              aria-hidden="true"
            >
              /
            </span>
            <span className="text-[1.45rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[1.75rem]">
              {project.title}
            </span>
          </span>

          <span className="block max-w-[42rem] text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/55 sm:text-[10px]">
            {project.teaser}
          </span>

          {project.signals && project.signals.length > 0 ? (
            <span className="block text-[9px] font-semibold uppercase tracking-[0.1em] text-ink/35 sm:text-[10px]">
              {project.signals.join(" · ")}
            </span>
          ) : null}
        </span>

        <ExpandToggle open={open} />
      </button>

      {open ? (
        <div id={panelId} className="pb-2">
          <div className="overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:thin]">
            <div className="grid min-w-[820px] grid-cols-[1fr_1.45fr_1fr] items-start gap-0 border-t border-line lg:min-w-0">
              {project.stages.map((stage) => (
                <StageColumn
                  key={`${project.id}-${stage.number}`}
                  stage={stage}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
