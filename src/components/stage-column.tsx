import type { ProcessStep } from "@/content/projects";
import { FdmPrintSection } from "@/components/fdm-print-section";
import { MediaPlaceholder } from "@/components/media-placeholder";
import { ModelViewerPanel } from "@/components/model-viewer-panel";
import { SpecificationList } from "@/components/specification-list";
import { StageNarrativeBlock } from "@/components/stage-narrative";
import { TechnicalDrawings } from "@/components/technical-drawings";

type StageColumnProps = {
  stage: ProcessStep;
};

export function StageColumn({ stage }: StageColumnProps) {
  if (stage.fdmCaseStudy) {
    return (
      <article className="flex min-w-0 flex-col self-start bg-background px-4 py-5 sm:px-5 sm:py-6">
        <h3 className="font-mono text-[0.85rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[0.95rem]">
          {stage.title}
        </h3>
        <FdmPrintSection caseStudy={stage.fdmCaseStudy} />
      </article>
    );
  }

  const documented = Boolean(stage.specifications?.length);
  const frames = stage.model ? stage.frames.slice(1) : stage.frames;

  return (
    <article className="flex min-w-0 flex-col self-start bg-background px-4 py-5 sm:px-5 sm:py-6">
      <h3 className="font-mono text-[0.85rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[0.95rem]">
        {stage.title}
      </h3>

      <div className="mt-5 flex flex-col gap-0">
        {stage.model ? (
          <ModelViewerPanel
            glbSrc={stage.model.glb}
            stlHref={stage.model.stl}
            stlFileName={stage.model.stlFileName}
            downloadHref={stage.model.downloadHref}
            downloadFileName={stage.model.downloadFileName}
            downloadLabel={stage.model.downloadLabel}
            label={stage.model.label}
            initialView={stage.model.initialView}
          />
        ) : null}

        {stage.additionalModels?.map((extra) => (
          <ModelViewerPanel
            key={extra.glb}
            glbSrc={extra.glb}
            stlHref={extra.stl}
            stlFileName={extra.stlFileName}
            downloadHref={extra.downloadHref}
            downloadFileName={extra.downloadFileName}
            downloadLabel={extra.downloadLabel}
            label={extra.label}
            initialView={extra.initialView}
          />
        ))}

        {stage.technicalDrawings && stage.technicalDrawings.length > 0 ? (
          <TechnicalDrawings
            intro={stage.drawingsIntro}
            drawings={stage.technicalDrawings}
          />
        ) : null}

        {stage.narrative ? (
          <div className="mt-6">
            <StageNarrativeBlock narrative={stage.narrative} />
          </div>
        ) : null}

        {frames.map((frame) => (
          <MediaPlaceholder
            key={`${stage.number}-${frame.label}`}
            label={frame.label}
            emphasis={frame.emphasis}
            imageHref={frame.imageHref}
            caption={frame.caption}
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
