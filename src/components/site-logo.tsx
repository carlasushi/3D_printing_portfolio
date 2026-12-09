"use client";

import Link from "next/link";
import { useState } from "react";
import { ScrambleText } from "@/components/scramble-text";

/** Brand mark: stacked CARLA / PALOMA wordmark. */
export function SiteLogo() {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="/"
      aria-label="Carla Paloma — home"
      className="group relative inline-flex shrink-0 text-ink"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <span className="flex flex-col text-[1.65rem] font-normal uppercase leading-[0.95] tracking-[-0.02em] sm:text-[2.15rem] md:text-[1.55rem]">
        <ScrambleText text="CARLA" active={hovered} durationMs={520} />
        <ScrambleText text="PALOMA" active={hovered} durationMs={520} />
      </span>
    </Link>
  );
}
