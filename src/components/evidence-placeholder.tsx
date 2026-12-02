"use client";

import { useEffect, useId, useState } from "react";

type EvidencePlaceholderProps = {
  label: string;
  description?: string;
  imageHref?: string;
  downloadHref?: string;
  downloadFileName?: string;
  downloadLabel?: string;
  /** Match the column 01 crab STL viewer proportions when empty. */
  size?: "default" | "model";
};

export function EvidencePlaceholder({
  label,
  description,
  imageHref,
  downloadHref,
  downloadFileName,
  downloadLabel = "DOWNLOAD",
  size = "default",
}: EvidencePlaceholderProps) {
  const [enlarged, setEnlarged] = useState(false);
  const titleId = useId();
  const isModelSize = size === "model";
  const hasImage = Boolean(imageHref);
  const showDownloadRow = isModelSize || Boolean(downloadHref);

  const frameClass = hasImage
    ? "relative w-full bg-white"
    : isModelSize
      ? "relative aspect-[3/4] min-h-[18rem] w-full bg-placeholder lg:min-h-[28rem]"
      : "relative aspect-[4/3] w-full max-w-full bg-placeholder";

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

  return (
    <>
      <figure
        className={
          isModelSize
            ? "flex min-w-0 w-full max-w-full flex-col overflow-hidden"
            : "min-w-0 w-full max-w-full overflow-hidden"
        }
      >
        <div className={`group/evidence ${frameClass}`} aria-label={label}>
          {imageHref ? (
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
                className="evidence-photo block h-auto w-full"
              />
              <span className="evidence-grain" aria-hidden="true" />
            </button>
          ) : (
            <figcaption className="absolute bottom-4 left-4 right-4 z-[2] text-[9px] font-semibold uppercase tracking-[0.18em] text-ink sm:bottom-5 sm:left-5 sm:text-[10px]">
              {label}
            </figcaption>
          )}
        </div>

        {showDownloadRow ? (
          <div className="px-3 py-2 sm:px-4 sm:py-2">
            {downloadHref ? (
              <a
                href={downloadHref}
                download={downloadFileName}
                className="link-ref inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink underline decoration-line underline-offset-[4px] sm:text-[11px]"
              >
                {downloadLabel}
              </a>
            ) : (
              <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink underline decoration-line underline-offset-[4px] sm:text-[11px]">
                {downloadLabel}
              </span>
            )}
          </div>
        ) : description ? (
          <p className="border-t border-line px-3 py-2.5 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/60 sm:px-4 sm:text-[10px]">
            {description}
          </p>
        ) : null}
      </figure>

      {enlarged && imageHref ? (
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
            className="group/evidence relative max-h-[min(92vh,920px)] w-full max-w-[1100px] overflow-auto bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageHref}
              alt={label}
              className="evidence-photo block h-auto w-full"
            />
            <span className="evidence-grain" aria-hidden="true" />
          </div>
        </div>
      ) : null}
    </>
  );
}
