"use client";

import { useEffect, useState, type RefObject } from "react";
import { createPortal } from "react-dom";

type Line = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

const DESKTOP_QUERY = "(min-width: 768px)";

function measureLines(anchor: HTMLElement): Line[] | null {
  if (!window.matchMedia(DESKTOP_QUERY).matches) return null;

  const page = document.querySelector("[data-page-frame]");
  if (!page) return null;

  const box = (selector: string) =>
    anchor.querySelector(selector)?.getBoundingClientRect();
  const tl = box(".project-frame__corner--tl");
  const tr = box(".project-frame__corner--tr");
  const bl = box(".project-frame__corner--bl");
  const br = box(".project-frame__corner--br");
  if (!tl || !tr || !bl || !br) return null;

  const pageBox = page.getBoundingClientRect();

  return [
    { x1: tl.left, y1: tl.top, x2: pageBox.left, y2: pageBox.top },
    { x1: tr.right, y1: tr.top, x2: pageBox.right, y2: pageBox.top },
    { x1: bl.left, y1: bl.bottom, x2: pageBox.left, y2: pageBox.bottom },
    { x1: br.right, y1: br.bottom, x2: pageBox.right, y2: pageBox.bottom },
  ];
}

/** Desktop lines from each viewfinder corner to the matching page-frame corner. */
export function PageCornerLines({
  active,
  anchorRef,
}: {
  active: boolean;
  anchorRef: RefObject<HTMLDivElement | null>;
}) {
  const [lines, setLines] = useState<Line[] | null>(null);
  const [visible, setVisible] = useState(false);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const anchor = anchorRef.current;
    if (!active || !anchor) {
      setVisible(false);
      const hide = window.setTimeout(() => setLines(null), 320);
      return () => window.clearTimeout(hide);
    }

    let frame = 0;
    const measure = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
      setLines(measureLines(anchor));
    };

    measure();
    const show = window.requestAnimationFrame(() => setVisible(true));

    const onChange = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(measure);
    };

    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);

    return () => {
      window.cancelAnimationFrame(show);
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
    };
  }, [active, anchorRef]);

  if (!lines || typeof document === "undefined") return null;

  return createPortal(
    <svg
      aria-hidden="true"
      width={viewport.width}
      height={viewport.height}
      viewBox={`0 0 ${viewport.width} ${viewport.height}`}
      className={`pointer-events-none fixed left-0 top-0 z-40 overflow-visible transition-opacity duration-300 ${
        visible && active ? "opacity-100" : "opacity-0"
      }`}
    >
      {lines.map((line) => (
        <line
          key={`${line.x1}-${line.y1}-${line.x2}-${line.y2}`}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="rgba(17, 17, 17, 0.55)"
          strokeWidth="1"
        />
      ))}
    </svg>,
    document.body,
  );
}
