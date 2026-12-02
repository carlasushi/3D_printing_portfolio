import type { ScriptAccordion } from "@/content/fdm-case-study";

type ScriptDownloadProps = {
  script: ScriptAccordion;
};

export function ScriptDownload({ script }: ScriptDownloadProps) {
  return (
    <div className="space-y-4 py-4">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
          {script.heading}
        </p>
        <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink/50">
          {script.subtitle}
        </p>
        {script.downloadHref ? (
          <a
            href={script.downloadHref}
            download={script.downloadFileName}
            className="link-ref mt-3 inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink underline decoration-line underline-offset-[4px] sm:text-[11px]"
          >
            {script.downloadLabel ?? "DOWNLOAD PYTHON SCRIPT"}
          </a>
        ) : null}
      </div>

      <div>
        <h5 className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
          Adjustable Parameters
        </h5>
        <ul className="mt-2 space-y-1.5">
          {script.adjustableParameters.map((parameter) => (
            <li
              key={parameter.name}
              className="text-[9px] font-semibold uppercase tracking-[0.08em] text-ink sm:text-[10px]"
            >
              <span className="underline decoration-line underline-offset-2">
                {parameter.name}
              </span>
              <span className="text-ink/45"> — {parameter.description}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h5 className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
          Run in Blender
        </h5>
        <ol className="mt-2 list-decimal space-y-1.5 pl-4">
          {script.runSteps.map((step) => (
            <li
              key={step}
              className="text-[9px] font-semibold uppercase tracking-[0.08em] text-ink sm:text-[10px]"
            >
              {step}
            </li>
          ))}
        </ol>
      </div>

      <p className="whitespace-pre-line text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/55 sm:text-[10px]">
        {script.note}
      </p>
    </div>
  );
}
