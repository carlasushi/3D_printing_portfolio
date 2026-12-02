import { AsciiBrand } from "@/components/ascii-brand";

type ProjectHeaderProps = {
  category: string;
  title: string;
};

export function ProjectHeader({ category, title }: ProjectHeaderProps) {
  return (
    <header className="border-b border-line pb-12 sm:pb-16">
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink">
        {category}
      </p>
      <AsciiBrand title={title} />
    </header>
  );
}
