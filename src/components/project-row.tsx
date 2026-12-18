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
        className="group flex w-full items-start justify-between gap-4 border-t border-ink py-5 text-left transition-colors hover:bg-placeholder/50 sm:gap-6 sm:py-6"
      >
        <span className="min-w-0 space-y-2">
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span
              id={`project-${project.id}`}
              className="text-[0.72rem] tracking-[-0.01em] text-ink/40 sm:text-[0.78rem]"
            >
              {project.index}
            </span>
            <span
              className="text-[1rem] text-ink/25 sm:text-[1.1rem]"
              aria-hidden="true"
            >
              /
            </span>
            <span className="text-[1.25rem] font-medium tracking-[-0.02em] text-ink sm:text-[1.45rem]">
              {project.title}
            </span>
          </span>

          <span className="block max-w-[42rem] text-[0.82rem] leading-relaxed tracking-[-0.01em] text-ink/55">
            {project.teaser}
          </span>

          {project.signals && project.signals.length > 0 ? (
            <span className="block text-[0.72rem] tracking-[-0.01em] text-ink/35">
              {project.signals.join(" · ")}
            </span>
          ) : null}
        </span>

        <ExpandToggle open={open} />
      </button>

      {open ? (
        <div id={panelId} className="pb-2">
          <div className="pb-1 lg:overflow-x-auto lg:[-ms-overflow-style:none] lg:[scrollbar-width:thin]">
            <div
              className={
                project.layout === "cad"
                  ? "grid grid-cols-1 items-start gap-0 border-t border-ink md:grid-cols-2 lg:min-w-0"
                  : "grid grid-cols-1 items-start gap-0 border-t border-ink lg:min-w-[820px] lg:grid-cols-[1fr_1.45fr_1fr]"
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
        </div>
      ) : null}
    </section>
  );
}
