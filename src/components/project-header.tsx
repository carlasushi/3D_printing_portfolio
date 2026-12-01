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
      <h1 className="mt-8 font-typewriter text-[clamp(2.4rem,6.2vw,5.25rem)] font-normal uppercase leading-[0.92] tracking-[0.06em] text-ink">
        {title}
      </h1>
    </header>
  );
}
