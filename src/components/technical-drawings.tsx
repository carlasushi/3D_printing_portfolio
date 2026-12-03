import type { TechnicalDrawing } from "@/content/projects";

type TechnicalDrawingsProps = {
  intro?: string;
  drawings: TechnicalDrawing[];
};

/**
 * INPUT part drawings in top → bottom assembly order.
 * Each row: numbered title, note, drawing plate, download when available.
 */
export function TechnicalDrawings({ intro, drawings }: TechnicalDrawingsProps) {
  if (drawings.length === 0) return null;

  return (
    <section className="border-t border-line pt-5">
      <h4 className="text-[0.78rem] font-bold uppercase tracking-[0.14em] text-ink sm:text-[0.85rem]">
        Technical Drawings
      </h4>
      {intro ? (
        <p className="mt-2 text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink/50 sm:text-[11px]">
          {intro}
        </p>
      ) : null}

      <div className="mt-4 space-y-0">
        {drawings.map((drawing) => (
          <article
            key={drawing.number}
            className="border-t border-line first:border-t-0"
          >
            <div className="flex items-baseline justify-between gap-3 py-3">
              <div className="min-w-0 space-y-1">
                <p className="text-[0.78rem] font-semibold leading-snug tracking-[0.02em] text-ink">
                  <span className="font-bold tracking-[0.04em]">
                    {drawing.number}
                  </span>
                  <span className="mx-1.5 text-ink/35" aria-hidden="true">
                    —
                  </span>
                  {drawing.title}
                </p>
                {drawing.note ? (
                  <p className="text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink/45 sm:text-[11px]">
                    {drawing.note}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-placeholder">
              {drawing.imageHref ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={drawing.imageHref}
                  alt={drawing.title}
                  className="absolute inset-0 h-full w-full object-contain object-center p-3"
                />
              ) : (
                <p className="absolute bottom-3 left-3 right-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink/40 sm:text-[10px]">
                  Drawing forthcoming
                </p>
              )}
            </div>

            <div className="px-0 py-2">
              {drawing.downloadHref ? (
                <a
                  href={drawing.downloadHref}
                  download={drawing.downloadFileName}
                  className="link-ref inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink underline decoration-line underline-offset-[4px] sm:text-[11px]"
                >
                  {drawing.downloadLabel ?? "DOWNLOAD DRAWING"}
                </a>
              ) : (
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/30 underline decoration-line underline-offset-[4px] sm:text-[11px]">
                  {drawing.downloadLabel ?? "DOWNLOAD DRAWING"}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
