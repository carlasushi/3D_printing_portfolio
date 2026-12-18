"use client";

import { useState } from "react";
import type { ProjectSection as ProjectSectionData } from "@/content/projects";
import { ExpandToggle } from "@/components/expand-toggle";
import { StageColumn } from "@/components/stage-column";

type ProjectSectionProps = {
  section: ProjectSectionData;
  projectId: string;
};

export function ProjectSection({ section, projectId }: ProjectSectionProps) {
  const [open, setOpen] = useState(Boolean(section.defaultOpen));
  const panelId = `section-panel-${projectId}-${section.id}`;
  const layout = section.layout ?? "fabrication";

  return (
    <section
      aria-labelledby={`section-${projectId}-${section.id}`}
      className="border-t border-ink"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-placeholder/50 sm:gap-6 sm:py-6"
      >
        <span className="min-w-0 space-y-2">
          <span
            id={`section-${projectId}-${section.id}`}
            className="block font-mono text-[1.05rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[1.15rem]"
          >
            {section.title}
          </span>
          {section.signals && section.signals.length > 0 ? (
            <span className="block font-mono text-[0.72rem] uppercase tracking-[0.06em] text-ink/45">
              {section.signals.join(" · ")}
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
                layout === "cad"
                  ? "grid grid-cols-1 items-start gap-0 border-t border-ink md:grid-cols-[1.35fr_1fr] lg:min-w-0"
                  : "grid grid-cols-1 items-start gap-0 border-t border-ink lg:min-w-[820px] lg:grid-cols-[1fr_1.45fr_1fr]"
              }
            >
              {section.stages.map((stage) => (
                <StageColumn
                  key={`${projectId}-${section.id}-${stage.number}`}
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
