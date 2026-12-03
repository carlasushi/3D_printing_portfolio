import type { Metadata } from "next";
import { aboutPage } from "@/content/site";

export const metadata: Metadata = {
  title: aboutPage.title,
};

export default function AboutPage() {
  return (
    <main className="w-full flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-[40rem] space-y-6">
        <h1 className="text-[1.65rem] font-medium tracking-[-0.03em] text-ink sm:text-[2rem]">
          {aboutPage.title}
        </h1>
        <p className="text-[1rem] leading-relaxed tracking-[-0.01em] text-ink/75">
          {aboutPage.intro}
        </p>
        {aboutPage.body.map((paragraph) => (
          <p
            key={paragraph}
            className="text-[0.95rem] leading-relaxed tracking-[-0.01em] text-ink/60"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </main>
  );
}
