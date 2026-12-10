import type { Metadata } from "next";
import Link from "next/link";
import { OtherProjectsGallery } from "@/components/other-projects-gallery";

export const metadata: Metadata = {
  title: "Other projects",
};

const pieces = [
  {
    title: "Bull",
    src: "/images/other/bull.jpg",
    finished: "/images/other/bull-porcelain.jpg",
  },
  {
    title: "Horse",
    src: "/images/other/horse.png",
    finished: "/images/other/horse-porcelain.jpg",
  },
  {
    title: "Snakes",
    src: "/images/other/snakes.png?v=6",
    finished: "/images/other/snakes-porcelain.jpg",
  },
  {
    title: "Ram",
    src: "/images/other/ram.png?v=1",
    finished: "/images/other/ram-porcelain.jpg",
  },
];

export default function OtherProjectsPage() {
  return (
    <main className="w-full flex-1 px-4 pt-8 pb-20 sm:px-6 sm:pt-10 sm:pb-28 lg:px-8 lg:pt-12 lg:pb-36">
      <div className="mb-8 border-b border-ink pb-6 sm:mb-10">
        <Link
          href="/"
          className="inline-block font-mono text-[0.95rem] uppercase tracking-[0.12em] text-ink/45 sm:text-[1rem]"
        >
          ← Projects
        </Link>
        <div className="mt-3 flex items-end justify-between gap-6">
          <h1 className="font-mono text-[1.65rem] font-bold uppercase leading-tight tracking-[0.12em] text-ink sm:text-[2rem]">
            Other projects
          </h1>
          <p className="pb-1 font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ink/45">
            {String(pieces.length).padStart(2, "0")}
          </p>
        </div>
        <p className="mt-4 max-w-[40rem] font-mono text-[0.95rem] leading-relaxed text-ink/70 sm:text-[1rem]">
          A few sculptures from a larger body of work. Each follows the fabrication path developed
          for the{" "}
          <Link
            href="/projects/cancer-crab"
            className="underline decoration-line underline-offset-[0.18em]"
          >
            crab
          </Link>
          : sculpted digitally, resolved as an STL, then finished through casting and ceramic
          production.
        </p>
      </div>

      <OtherProjectsGallery pieces={pieces} />
    </main>
  );
}
