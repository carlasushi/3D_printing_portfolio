"use client";

import { useState, type ReactNode } from "react";

type OptimizationAccordionProps = {
  number: string;
  title: string;
  children: ReactNode;
};

export function OptimizationAccordion({
  number,
  title,
  children,
}: OptimizationAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <article className="border border-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left transition-colors hover:bg-placeholder/60 sm:px-4"
      >
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-ink">
          <span className="text-[1.15rem] font-bold leading-none tracking-[0.04em]">
            {number}
          </span>
          <span className="text-ink/35" aria-hidden="true">
            —
          </span>
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.12em]">
            {title}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-[14px] font-semibold leading-none text-ink/55"
        >
          {open ? "−" : "+"}
        </span>
      </button>

      {open ? (
        <div className="space-y-3 border-t border-line px-3 py-4 sm:px-4">{children}</div>
      ) : null}
    </article>
  );
}
