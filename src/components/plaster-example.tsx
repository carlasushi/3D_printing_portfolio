type PlasterExampleProps = {
  imageHref: string;
  label: string;
};

export function PlasterExample({ imageHref, label }: PlasterExampleProps) {
  return (
    <figure className="mt-4 overflow-hidden">
      <div className="group/evidence relative w-full bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageHref}
          alt={label}
          className="evidence-photo block h-auto w-full"
        />
        <span className="evidence-grain" aria-hidden="true" />
      </div>
      <figcaption className="px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-ink/45 sm:px-4 sm:text-[10px]">
        Example of plaster molds with casting clay inside
      </figcaption>
    </figure>
  );
}
