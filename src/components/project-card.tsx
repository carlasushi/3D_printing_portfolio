"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/content/projects";
import { ModelViewer } from "@/components/model-viewer";
import { ScrambleText } from "@/components/scramble-text";

type ProjectCardProps = {
  project: Project;
};

const mediaClassName = "aspect-[3/4] w-full";

export function ProjectCard({ project }: ProjectCardProps) {
  const href = `/projects/${project.id}`;
  const [hovered, setHovered] = useState(false);

  return (
    <article
      className="group flex h-full flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHovered(false);
        }
      }}
    >
      <div
        className={`relative overflow-hidden bg-placeholder transition-[box-shadow] duration-300 ease-out ${mediaClassName} ${
          hovered ? "shadow-[inset_0_0_0_1px_rgba(17,17,17,0.16)]" : ""
        }`}
      >
        {project.coverGlb ? (
          <ModelViewer
            src={project.coverGlb}
            label={project.title}
            initialView={project.coverView}
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <div className="absolute inset-0">
            {project.coverHref ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.coverHref}
                alt=""
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full items-end p-4">
                <p className="text-[0.72rem] uppercase tracking-[-0.01em] text-ink/35">
                  Image forthcoming
                </p>
              </div>
            )}
          </div>
        )}

        {/* Quiet viewfinder corners — no text over the model */}
        <div
          aria-hidden="true"
          className={`project-frame pointer-events-none absolute inset-3 z-10 transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="project-frame__corner project-frame__corner--tl" />
          <span className="project-frame__corner project-frame__corner--tr" />
          <span className="project-frame__corner project-frame__corner--bl" />
          <span className="project-frame__corner project-frame__corner--br" />
        </div>
      </div>

      <div className="space-y-1.5 pt-3">
        <div className="space-y-1.5">
          <h2 className="text-[0.92rem] font-medium uppercase leading-snug tracking-[-0.015em] text-ink">
            <ScrambleText text={project.title} active={hovered} durationMs={520} />
          </h2>

          {project.series ? (
            <p className="text-[0.78rem] uppercase tracking-[-0.01em] text-ink/45">
              {project.series}
            </p>
          ) : null}

          {project.signals && project.signals.length > 0 ? (
            <p className="pt-1 text-[0.78rem] uppercase tracking-[-0.01em] text-ink">
              {project.signals[0]}
            </p>
          ) : null}
        </div>

        <Link
          href={href}
          className={`link-ref inline-block pt-2 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-ink underline decoration-line underline-offset-[4px] transition-opacity duration-200 ${
            hovered ? "opacity-100" : "opacity-65"
          }`}
        >
          View project
        </Link>
      </div>
    </article>
  );
}
