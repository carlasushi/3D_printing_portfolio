import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-ink">
      <div className="flex flex-col gap-2 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-[0.72rem] tracking-[-0.01em] text-ink/50">
          {site.name}
        </p>
        <p className="text-[0.72rem] tracking-[-0.01em] text-ink/40">
          {site.tagline}
        </p>
      </div>
    </footer>
  );
}
