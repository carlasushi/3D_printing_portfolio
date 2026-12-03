"use client";

import { useEffect, useState } from "react";

type AsciiBrandProps = {
  title: string;
};

export function AsciiBrand({ title }: AsciiBrandProps) {
  const [glitching, setGlitching] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <div className="mt-8">
      <h1 className="sr-only">{title}</h1>
      <p
        aria-hidden="true"
        className={`brand-glitch relative inline-block max-w-full cursor-default font-mono text-[clamp(1.6rem,5vw,3.25rem)] font-bold uppercase leading-none tracking-[0.18em] text-ink outline-none ${
          glitching && !reducedMotion ? "is-glitching" : ""
        }`}
        tabIndex={0}
        data-text={title}
        onMouseEnter={() => setGlitching(true)}
        onMouseLeave={() => setGlitching(false)}
        onFocus={() => setGlitching(true)}
        onBlur={() => setGlitching(false)}
      >
        <span className="relative z-[1]">{title}</span>
      </p>
    </div>
  );
}
