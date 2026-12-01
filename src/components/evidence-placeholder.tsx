type EvidencePlaceholderProps = {
  label: string;
  description: string;
};

export function EvidencePlaceholder({ label, description }: EvidencePlaceholderProps) {
  return (
    <figure className="border border-line">
      <div
        className="relative aspect-[4/3] min-h-[14rem] bg-placeholder lg:min-h-[18rem]"
        aria-label={label}
      >
        <figcaption className="absolute bottom-4 left-4 right-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink sm:bottom-5 sm:left-5 sm:text-[10px]">
          {label}
        </figcaption>
      </div>
      <p className="border-t border-line px-3 py-2.5 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/60 sm:px-4 sm:text-[10px]">
        {description}
      </p>
    </figure>
  );
}
