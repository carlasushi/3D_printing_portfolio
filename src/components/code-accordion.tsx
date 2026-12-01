"use client";

import { useMemo, useState } from "react";
import type { ScriptAccordion } from "@/content/fdm-case-study";
import { highlightPython } from "@/lib/highlight-python";

type CodeAccordionProps = {
  script: ScriptAccordion;
};

export function CodeAccordion({ script }: CodeAccordionProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const highlighted = useMemo(() => highlightPython(script.source), [script.source]);

  const copySource = async () => {
    try {
      await navigator.clipboard.writeText(script.source);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch (error) {
      console.error("Unable to copy script:", error);
    }
  };

  return (
    <div className="border border-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left transition-colors hover:bg-placeholder/60 sm:px-4"
      >
        <span>
          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
            {script.heading}
          </span>
          <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/50">
            {script.subtitle}
          </span>
        </span>
        <span aria-hidden="true" className="text-[14px] font-semibold leading-none text-ink/55">
          {open ? "−" : "+"}
        </span>
      </button>

      {open ? (
        <div className="border-t border-line">
          <div className="relative border-b border-line bg-placeholder/40">
            <button
              type="button"
              onClick={copySource}
              className="absolute right-2 top-2 z-10 border border-line bg-white px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-placeholder sm:right-3 sm:top-3"
            >
              {copied ? "Copied" : "Copy Code"}
            </button>
            <pre className="overflow-x-auto px-3 py-4 pr-24 text-[10px] leading-5 text-ink sm:px-4 sm:text-[11px]">
              <code dangerouslySetInnerHTML={{ __html: highlighted }} />
            </pre>
          </div>

          <div className="space-y-5 px-3 py-4 sm:px-4">
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                Adjustable Parameters
              </h5>
              <ul className="mt-2 space-y-1.5">
                {script.adjustableParameters.map((parameter) => (
                  <li
                    key={parameter.name}
                    className="text-[9px] font-semibold uppercase tracking-[0.08em] text-ink sm:text-[10px]"
                  >
                    <span className="underline decoration-line underline-offset-2">
                      {parameter.name}
                    </span>
                    <span className="text-ink/45"> — {parameter.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                Run in Blender
              </h5>
              <ol className="mt-2 list-decimal space-y-1.5 pl-4">
                {script.runSteps.map((step) => (
                  <li
                    key={step}
                    className="text-[9px] font-semibold uppercase tracking-[0.08em] text-ink sm:text-[10px]"
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <p className="whitespace-pre-line text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/55 sm:text-[10px]">
              {script.note}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
