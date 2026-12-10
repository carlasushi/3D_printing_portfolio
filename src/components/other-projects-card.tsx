"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PageCornerLines } from "@/components/page-corner-lines";

/** Fourth-column card for the sculpture archive. */
export function OtherProjectsCard() {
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
      <Link href="/other-projects" className="other-projects-card flex h-full flex-col">
        <div
          className={`relative aspect-[3/4] w-full overflow-hidden bg-placeholder transition-[box-shadow] duration-300 ease-out ${
            hovered ? "shadow-[inset_0_0_0_1px_rgba(17,17,17,0.16)]" : ""
          }`}
        >
          <div className="flex h-full w-full items-end p-4">
            <p className="text-[0.72rem] uppercase tracking-[-0.01em] text-ink/35">
              Forthcoming
            </p>
          </div>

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

        <div className="space-y-1.5 pt-3">
          <h2 className="flex flex-col items-start text-[1.35rem] font-normal uppercase leading-tight tracking-[-0.02em] text-ink sm:text-[1.55rem]">
            <span>Other projects</span>
            <span className="link-ref inline-flex items-baseline gap-x-[0.4em] font-normal underline decoration-line underline-offset-[0.18em]">
              <span aria-hidden="true">-</span>
              See other projects
            </span>
          </h2>
        </div>
      </Link>

      <PageCornerLines active={hovered} anchorRef={frameRef} />
    </article>
  );
}
