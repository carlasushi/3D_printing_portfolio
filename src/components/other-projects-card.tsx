/** Fourth-column template card for work outside the main series. */
export function OtherProjectsCard() {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-placeholder">
        <div className="flex h-full w-full items-end p-4">
          <p className="text-[0.72rem] uppercase tracking-[-0.01em] text-ink/35">
            Forthcoming
          </p>
        </div>
      </div>

      <div className="space-y-1.5 pt-3">
        <h2 className="text-[1.35rem] font-normal uppercase leading-tight tracking-[-0.02em] text-ink sm:text-[1.55rem]">
          Other projects
        </h2>
      </div>
    </article>
  );
}
