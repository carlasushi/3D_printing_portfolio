import type { ProcessStep } from "@/content/projects";
import { FdmPrintSection } from "@/components/fdm-print-section";
import { MediaPlaceholder } from "@/components/media-placeholder";
import { ModelViewerPanel } from "@/components/model-viewer-panel";
import { SpecificationList } from "@/components/specification-list";

type StageColumnProps = {
  stage: ProcessStep;
};

export function StageColumn({ stage }: StageColumnProps) {
  if (stage.fdmCaseStudy) {
    return (
      <article className="flex h-full min-w-0 flex-col border-b border-r border-line bg-background px-4 py-5 sm:px-5 sm:py-6">
        <h3 className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-ink">
          <span className="text-[1.65rem] font-bold leading-none tracking-[0.04em] sm:text-[1.9rem]">
            {stage.number}
          </span>
          <span className="text-sm font-semibold leading-none text-ink/40" aria-hidden="true">
            /
          </span>
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] sm:text-[0.78rem]">
            {stage.title}
          </span>
        </h3>
        <FdmPrintSection caseStudy={stage.fdmCaseStudy} />
      </article>
    );
  }

  const documented = Boolean(stage.specifications?.length);
  const frames = stage.model ? stage.frames.slice(1) : stage.frames;

  return (
    <article className="flex h-full min-w-0 flex-col border-b border-r border-line bg-background px-4 py-5 sm:px-5 sm:py-6">
      <h3 className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-ink">
        <span className="text-[1.65rem] font-bold leading-none tracking-[0.04em] sm:text-[1.9rem]">
          {stage.number}
        </span>
        <span className="text-sm font-semibold leading-none text-ink/40" aria-hidden="true">
          /
        </span>
        <span className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] sm:text-[0.78rem]">
          {stage.title}
        </span>
      </h3>

      <div className="mt-5 flex flex-1 flex-col gap-0 border border-line">
        {stage.model ? (
          <ModelViewerPanel
            glbSrc={stage.model.glb}
            stlHref={stage.model.stl}
            stlFileName={stage.model.stlFileName}
            label={stage.model.label}
          />
        ) : null}

        {frames.map((frame, index) => (
          <MediaPlaceholder
            key={`${stage.number}-${frame.label}`}
            label={frame.label}
            emphasis={frame.emphasis}
            bordered={Boolean(stage.model) || index > 0}
          />
        ))}
      </div>

      {documented ? (
        <div className="mt-0">
          <SpecificationList specifications={stage.specifications ?? []} />
        </div>
      ) : null}
    </article>
  );
}
