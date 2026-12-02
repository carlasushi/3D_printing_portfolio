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
      <div className="flex flex-col">
        <div className={viewportClass}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageHref}
            alt={label}
            className="absolute inset-0 h-full w-full object-contain object-center p-2 sm:p-3 lg:p-4"
          />
        </div>
        {caption ? (
          <div className="px-3 py-2 sm:px-4 sm:py-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink sm:text-[11px]">
              {caption}
            </p>
          </div>
        ) : null}
      </div>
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
