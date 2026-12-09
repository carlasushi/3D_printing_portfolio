"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_/<>";

type ScrambleTextProps = {
  text: string;
  active: boolean;
  className?: string;
  /** Total scramble duration in ms. */
  durationMs?: number;
};

/** Continuance-style letter scramble that resolves to the final string. */
export function ScrambleText({
  text,
  active,
  className,
  durationMs = 700,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!active) {
      setDisplay(text);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplay(text);
      return;
    }

    const chars = text.split("");
    const totalFrames = Math.max(10, Math.round(durationMs / 28));
    let frame = 0;
    let raf = 0;

    const tick = () => {
      frame += 1;
      const progress = frame / totalFrames;
      const revealed = Math.floor(progress * chars.length);

      setDisplay(
        chars
          .map((char, index) => {
            if (char === " " || char === "—" || char === "|" || char === "·") {
              return char;
            }
            if (index < revealed) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? char;
          })
          .join(""),
      );

      if (frame < totalFrames) {
        raf = window.setTimeout(tick, 28);
      } else {
        setDisplay(text);
      }
    };

    tick();

    return () => {
      window.clearTimeout(raf);
    };
  }, [active, text, durationMs]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
