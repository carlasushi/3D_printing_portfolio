import type { MediaEmphasis } from "@/content/projects";

const frameSize: Record<MediaEmphasis, string> = {
  primary: "aspect-[4/3]",
  secondary: "aspect-[2/1]",
  sole: "aspect-[3/4] min-h-[18rem] lg:min-h-[28rem]",
};

type MediaPlaceholderProps = {
  label: string;
  emphasis: MediaEmphasis;
  imageHref?: string;
  caption?: string;
};

export function MediaPlaceholder({
  label,
  emphasis,
  imageHref,
  caption,
}: MediaPlaceholderProps) {
  if (imageHref) {
    const viewportClass =
      emphasis === "sole"
        ? "relative aspect-[3/4] min-h-[18rem] w-full overflow-hidden bg-white lg:min-h-[28rem]"
        : `relative w-full overflow-hidden bg-white ${frameSize[emphasis]}`;

    return (
      <figure className="flex flex-col">
        <div className={viewportClass}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageHref}
            alt={label}
            className={
              caption
                ? "absolute inset-0 h-full w-full object-contain object-center p-2 pb-[5.75rem] sm:p-3 sm:pb-[6.25rem] lg:p-4 lg:pb-[6.75rem]"
                : "absolute inset-0 h-full w-full object-contain object-center p-2 sm:p-3 lg:p-4"
            }
          />
          {caption ? (
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] bg-white/92 px-4 pb-4 pt-5 whitespace-pre-line text-[9px] font-semibold uppercase leading-relaxed tracking-[0.14em] text-ink sm:px-5 sm:pb-5 sm:pt-6 sm:text-[10px]">
              {caption}
            </figcaption>
          ) : null}
        </div>
      </figure>
    );
  }

  return (
    <figure
      className={`relative bg-placeholder ${frameSize[emphasis]}`}
      aria-label={label}
    >
      <figcaption className="absolute bottom-4 left-4 right-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-ink sm:bottom-5 sm:left-5 sm:text-[10px]">
        {label}
      </figcaption>
    </figure>
  );
}
