import type { MediaEmphasis } from "@/content/projects";

const frameSize: Record<MediaEmphasis, string> = {
  primary: "aspect-[4/3]",
  secondary: "aspect-[2/1]",
  sole: "min-h-[16rem] flex-1 aspect-[3/4]",
};

type MediaPlaceholderProps = {
  label: string;
  emphasis: MediaEmphasis;
  bordered?: boolean;
};

export function MediaPlaceholder({
  label,
  emphasis,
  bordered = false,
}: MediaPlaceholderProps) {
  return (
    <figure
      className={`relative bg-placeholder ${frameSize[emphasis]} ${
        bordered ? "border-t border-line" : ""
      }`}
      aria-label={label}
    >
      <figcaption className="absolute bottom-4 left-4 right-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink sm:bottom-5 sm:left-5 sm:text-[10px]">
        {label}
      </figcaption>
    </figure>
  );
}
