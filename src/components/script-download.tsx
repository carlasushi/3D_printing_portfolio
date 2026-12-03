import type { ScriptAccordion } from "@/content/fdm-case-study";

type ScriptDownloadProps = {
  script: ScriptAccordion;
};

/** Download-only Blender script control (no inline source). */
export function ScriptDownload({ script }: ScriptDownloadProps) {
  if (!script.downloadHref) return null;

  return (
    <div className="py-1">
      <p className="text-[10px] font-medium tracking-[0.01em] text-ink/50 sm:text-[11px]">
        {script.subtitle}
      </p>
      <a
        href={script.downloadHref}
        download={script.downloadFileName}
        className="link-ref mt-2 inline-block text-[10px] font-semibold uppercase tracking-[0.14em] text-ink underline decoration-line underline-offset-[4px] sm:text-[11px]"
      >
        {script.downloadLabel ?? "DOWNLOAD .PY"}
      </a>
    </div>
  );
}
