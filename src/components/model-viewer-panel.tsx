"use client";

import { ModelViewer } from "@/components/model-viewer";

type ModelViewerPanelProps = {
  glbSrc: string;
  stlHref: string;
  stlFileName?: string;
  label?: string;
};

export function ModelViewerPanel({
  glbSrc,
  stlHref,
  stlFileName = "model.stl",
  label,
}: ModelViewerPanelProps) {
  return (
    <div className="flex flex-col">
      <ModelViewer
        src={glbSrc}
        label={label}
        className="aspect-[3/4] min-h-[18rem] w-full border-b border-line lg:min-h-[28rem]"
      />
      <div className="px-3 py-2 sm:px-4 sm:py-2">
        <a
          href={stlHref}
          download={stlFileName}
          className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink underline decoration-line underline-offset-[4px] transition-colors hover:decoration-ink sm:text-[11px]"
        >
          DOWNLOAD STL
        </a>
      </div>
    </div>
  );
}
