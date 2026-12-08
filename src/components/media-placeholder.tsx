"use client";

import { useEffect, useId, useState } from "react";
import type { MediaEmphasis } from "@/content/projects";

const frameSize: Record<MediaEmphasis, string> = {
  primary: "aspect-[4/3]",
  secondary: "aspect-[2/1]",
  sole: "aspect-[3/4] min-h-[18rem] lg:min-h-[28rem]",
};

type MediaPlaceholderProps = {
  label: string;
  emphasis: MediaEmphasis;
  imageHref?: string;
  caption?: string;
};

export function MediaPlaceholder({
  label,
  emphasis,
  imageHref,
  caption,
}: MediaPlaceholderProps) {
  const [enlarged, setEnlarged] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!enlarged) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setEnlarged(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [enlarged]);

  if (imageHref) {
    return (
      <>
        <figure className="flex flex-col">
          <div className="relative w-full overflow-hidden bg-white">
            <button
              type="button"
              onClick={() => setEnlarged(true)}
              className="relative block w-full cursor-zoom-in border-0 bg-transparent p-0 text-left"
              aria-label={`Enlarge ${label}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageHref}
                alt={label}
                className="block h-auto w-full object-contain object-center"
              />
            </button>
          </div>
          {caption ? (
            <figcaption className="whitespace-pre-line px-3 py-3 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-ink sm:px-4 sm:py-4 sm:text-[10px]">
              {caption}
            </figcaption>
          ) : null}
        </figure>

        {enlarged ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-white/92 p-4 backdrop-blur-[2px] sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onClick={() => setEnlarged(false)}
          >
            <p id={titleId} className="sr-only">
              {label}
            </p>
            <button
              type="button"
              onClick={() => setEnlarged(false)}
              className="absolute right-4 top-4 z-[1] bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-placeholder sm:right-6 sm:top-6"
            >
              Close
            </button>
            <div
              className="relative max-h-[min(92vh,920px)] w-full max-w-[1100px] overflow-auto bg-white"
              onClick={(event) => event.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageHref}
                alt={label}
                className="block h-auto w-full"
              />
            </div>
          </div>
        ) : null}
      </>
    );
  }

  return (
    <figure
      className={`relative bg-placeholder ${frameSize[emphasis]}`}
      aria-label={label}
    >
      <figcaption className="absolute bottom-4 left-4 right-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink sm:bottom-5 sm:left-5 sm:text-[10px]">
        {label}
      </figcaption>
    </figure>
  );
}
