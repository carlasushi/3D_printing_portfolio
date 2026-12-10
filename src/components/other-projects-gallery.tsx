"use client";

import { useEffect, useRef, useState } from "react";
import { PageCornerLines } from "@/components/page-corner-lines";
import { ScrambleText } from "@/components/scramble-text";

export type OtherPiece = {
  title: string;
  src: string;
  finished: string;
};

function PieceCard({
  piece,
  index,
  open,
  onToggle,
}: {
  piece: OtherPiece;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const number = String(index + 1).padStart(2, "0");
  const place = index < 3 ? "lg:col-span-2" : "lg:col-span-2 lg:col-start-3";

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
      role="button"
      tabIndex={0}
      aria-expanded={open}
      data-porcelain-open={open ? "" : undefined}
      className={`group flex h-full cursor-pointer flex-col ${place}`}
      onClick={onToggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onToggle();
        }
      }}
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
        className={`relative aspect-square w-full overflow-hidden border bg-white transition-[box-shadow,border-color] duration-300 ease-out ${
          hovered || open
            ? "border-ink shadow-[inset_0_0_0_1px_rgba(17,17,17,0.9)]"
            : "border-ink/20"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={piece.src}
          alt={open ? "" : piece.title}
          className={`absolute inset-0 h-full w-full scale-[1.42] object-contain transition-opacity duration-500 ease-out ${
            open ? "opacity-0" : "opacity-100 group-hover:scale-[1.5]"
          }`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={piece.finished}
          alt={open ? `${piece.title} porcelain` : ""}
          className={`absolute inset-0 h-full w-full scale-[0.92] object-contain grayscale transition-opacity duration-500 ease-out ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <p className="pointer-events-none absolute left-3 top-3 z-10 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink/45">
          {number}
        </p>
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

      <h2 className="flex flex-col items-start pt-3 text-[1.35rem] font-normal uppercase leading-tight tracking-[-0.02em] text-ink sm:text-[1.55rem]">
        <ScrambleText text={piece.title} active={hovered} durationMs={520} />
        <span className="link-ref inline-flex items-baseline gap-x-[0.4em] font-normal underline decoration-line underline-offset-[0.18em]">
          <span aria-hidden="true">-</span>
          {open ? "See sculpt" : "See porcelain"}
        </span>
      </h2>
    </article>
  );
}

export function OtherProjectsGallery({ pieces }: { pieces: OtherPiece[] }) {
  const [openTitle, setOpenTitle] = useState<string | null>(null);

  useEffect(() => {
    if (!openTitle) return;
    const close = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (target && document.querySelector("[data-porcelain-open]")?.contains(target)) return;
      setOpenTitle(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenTitle(null);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [openTitle]);

  return (
    <div className="mx-auto grid w-full max-w-4xl grid-cols-1 items-stretch gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
      {pieces.map((piece, index) => (
        <PieceCard
          key={piece.title}
          piece={piece}
          index={index}
          open={openTitle === piece.title}
          onToggle={() => setOpenTitle((current) => (current === piece.title ? null : piece.title))}
        />
      ))}
    </div>
  );
}
