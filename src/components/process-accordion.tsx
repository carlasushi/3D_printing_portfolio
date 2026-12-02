"use client";

import { useState, type ReactNode } from "react";
import { ExpandToggle } from "@/components/expand-toggle";

type ProcessAccordionProps = {
  title: string;
  signals?: string[];
  advanced?: boolean;
  children: ReactNode;
};

export function ProcessAccordion({
  title,
  signals = [],
  advanced = false,
  children,
}: ProcessAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <article className="bg-white">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-start justify-between gap-3 px-0 py-3 text-left transition-colors hover:bg-placeholder/50"
      >
        <span className="min-w-0 space-y-2">
          <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-ink sm:text-[0.78rem]">
              {title}
            </span>
            {advanced ? (
              <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-ink/40">
                Advanced
              </span>
            ) : null}
          </span>
          {signals.length > 0 ? (
            <span className="block text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/45 sm:text-[10px]">
              {signals.join(" · ")}
            </span>
          ) : null}
        </span>
        <ExpandToggle open={open} />
      </button>

      {open ? (
        <div className="space-y-3 bg-[color-mix(in_srgb,black_3.5%,white)] py-4">
          {children}
        </div>
      ) : null}
    </article>
  );
}
