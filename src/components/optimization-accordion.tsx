"use client";

import { useState, type ReactNode } from "react";
import { ExpandToggle } from "@/components/expand-toggle";

type OptimizationAccordionProps = {
  number: string;
  title: string;
  summary?: string;
  children: ReactNode;
};

export function OptimizationAccordion({
  number,
  title,
  summary,
  children,
}: OptimizationAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <article className="bg-transparent">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-start justify-between gap-3 px-0 py-3 text-left transition-colors hover:bg-placeholder/40"
      >
        <span className="min-w-0 space-y-1.5 text-ink">
          <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-[1.05rem] font-bold leading-none tracking-[0.02em]">
              {number}
            </span>
            <span className="text-ink/35" aria-hidden="true">
              —
            </span>
            <span className="text-[0.78rem] font-semibold leading-snug tracking-[0.02em]">
              {title}
            </span>
          </span>
          {summary ? (
            <span className="block text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink/50 sm:text-[11px]">
              {summary}
            </span>
          ) : null}
        </span>
        <ExpandToggle open={open} />
      </button>

      {open ? <div className="space-y-3 py-3">{children}</div> : null}
    </article>
  );
}
