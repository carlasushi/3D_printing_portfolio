"use client";

import { ModelViewer } from "@/components/model-viewer";

type ModelViewerPanelProps = {
  glbSrc: string;
  stlHref?: string;
  stlFileName?: string;
  downloadHref?: string;
  downloadFileName?: string;
  downloadLabel?: string;
  label?: string;
  initialView?: {
    polarDeg: number;
    azimuthDeg: number;
    distanceScale?: number;
  };
};

export function ModelViewerPanel({
  glbSrc,
  stlHref,
  stlFileName = "model.stl",
  downloadHref,
  downloadFileName,
  downloadLabel = "DOWNLOAD STL",
  label,
  initialView,
}: ModelViewerPanelProps) {
  const href = downloadHref ?? stlHref ?? glbSrc;
  const fileName =
    downloadFileName ?? stlFileName ?? href.split("/").pop() ?? "model";

  return (
    <div className="flex flex-col">
      <ModelViewer
        src={glbSrc}
        label={label}
        initialView={initialView}
        className="aspect-[3/4] min-h-[20rem] w-full md:min-h-[32rem] lg:min-h-[min(70vh,44rem)]"
      />
      <div className="px-3 py-2 sm:px-4 sm:py-2">
        <a
          href={href}
          download={fileName}
          className="link-ref inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink underline decoration-line underline-offset-[4px] sm:text-[11px]"
        >
          {downloadLabel}
        </a>
      </div>
    </div>
  );
}
