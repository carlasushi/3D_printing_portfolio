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
      <article className="flex min-w-0 flex-col self-start bg-background px-4 py-5 sm:px-5 sm:py-6">
        <h3 className="text-[0.95rem] font-bold uppercase tracking-[0.14em] text-ink sm:text-[1.05rem]">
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
      <h3 className="text-[0.95rem] font-bold uppercase tracking-[0.14em] text-ink sm:text-[1.05rem]">
        {stage.title}
      </h3>

      <div className="mt-5 flex flex-col gap-0">
        {stage.model ? (
          <ModelViewerPanel
            glbSrc={stage.model.glb}
            stlHref={stage.model.stl}
            stlFileName={stage.model.stlFileName}
            downloadLabel={stage.model.downloadLabel}
            label={stage.model.label}
          />
        ) : null}

        {stage.additionalModels?.map((extra) => (
          <ModelViewerPanel
            key={extra.glb}
            glbSrc={extra.glb}
            stlHref={extra.stl}
            stlFileName={extra.stlFileName}
            downloadLabel={extra.downloadLabel}
            label={extra.label}
          />
        ))}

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
