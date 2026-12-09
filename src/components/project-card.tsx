"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { ModelViewer } from "@/components/model-viewer";
import { PageCornerLines } from "@/components/page-corner-lines";
import { ScrambleText } from "@/components/scramble-text";

type ProjectCardProps = {
  project: Project;
};

const mediaClassName = "aspect-[3/4] w-full";

export function ProjectCard({ project }: ProjectCardProps) {
  const href = `/projects/${project.id}`;
  const [hovered, setHovered] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hovered) return;

    const clearIfOutside = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return;
      const article = articleRef.current;
      if (!article?.contains(event.target as Node | null)) {
        setHovered(false);
      }
    };

    document.addEventListener("pointerdown", clearIfOutside);
    return () => document.removeEventListener("pointerdown", clearIfOutside);
  }, [hovered]);

  return (
    <article
      ref={articleRef}
      className="group flex h-full flex-col"
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") setHovered(false);
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "touch") setHovered(true);
      }}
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
          ref={frameRef}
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

      <PageCornerLines active={hovered} anchorRef={frameRef} />

      <div className="space-y-1.5 pt-3">
        <h2 className="flex flex-col items-start text-[1.35rem] font-normal uppercase leading-tight tracking-[-0.02em] text-ink sm:text-[1.55rem]">
          <ScrambleText text={project.title} active={hovered} durationMs={520} />
          <Link
            href={href}
            className="link-ref inline-flex items-baseline gap-x-[0.4em] font-normal underline decoration-line underline-offset-[0.18em]"
          >
            <span aria-hidden="true">-</span>
            View project
          </Link>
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
    </article>
  );
}
