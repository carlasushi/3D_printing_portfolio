import type { FdmCaseStudy, OptimizationDetail } from "@/content/fdm-case-study";
import { EvidencePlaceholder } from "@/components/evidence-placeholder";
import { OptimizationAccordion } from "@/components/optimization-accordion";
import { PlasterExample } from "@/components/plaster-example";
import { ProcessAccordion } from "@/components/process-accordion";
import { ScriptDownload } from "@/components/script-download";
import { SpecificationList } from "@/components/specification-list";

type FdmPrintSectionProps = {
  caseStudy: FdmCaseStudy;
};

function DetailBlock({
  detail,
  script,
}: {
  detail: OptimizationDetail;
  script: FdmCaseStudy["script"];
}) {
  switch (detail.type) {
    case "paragraph":
      return (
        <p className="text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink sm:text-[10px]">
          {detail.text}
        </p>
      );
    case "bullets":
      return (
        <ul className="space-y-1.5 pl-1">
          {detail.items.map((item) => (
            <li
              key={item}
              className="text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink sm:text-[10px]"
            >
              <span className="mr-2 text-ink/35">—</span>
              {item}
            </li>
          ))}
        </ul>
      );
    case "specs":
      return (
        <div>
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.14em] text-ink/55 sm:text-[10px]">
            Design specifications
          </p>
          <ul className="space-y-1.5 pl-1">
            {detail.items.map((item) => (
              <li
                key={item}
                className="text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink sm:text-[10px]"
              >
                <span className="mr-2 text-ink/35">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      );
    case "result":
      return (
        <p className="bg-placeholder/50 px-0 py-2.5 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink sm:text-[10px]">
          <span className="font-bold">Result:</span> {detail.text}
        </p>
      );
    case "script":
      return <ScriptDownload script={script} />;
    default:
      return null;
  }
}

function optimizationByNumber(caseStudy: FdmCaseStudy, number: string) {
  return caseStudy.optimizations.find((block) => block.number === number);
}

export function FdmPrintSection({ caseStudy }: FdmPrintSectionProps) {
  const buildPlateEvidence = caseStudy.evidence.find(
    (item) => item.label === "PRUSASLICER / BUILD PLATE",
  );
  const remainingEvidence = caseStudy.evidence.filter(
    (item) => item.label !== "PRUSASLICER / BUILD PLATE",
  );

  const prepareGeometry = optimizationByNumber(caseStudy, "02");
  const sliceArrange = ["01", "03", "04", "05"]
    .map((number) => optimizationByNumber(caseStudy, number))
    .filter((block): block is NonNullable<typeof block> => Boolean(block));

  return (
    <div className="mt-5 flex flex-col gap-0">
      {buildPlateEvidence ? (
        <EvidencePlaceholder
          label={buildPlateEvidence.label}
          description={buildPlateEvidence.description}
          imageHref={buildPlateEvidence.imageHref}
          downloadHref={buildPlateEvidence.downloadHref}
          downloadFileName={buildPlateEvidence.downloadFileName}
          downloadLabel={buildPlateEvidence.downloadLabel}
          size="model"
        />
      ) : null}

      <div className="flex flex-col gap-8 px-0 py-5 sm:py-6">
        <header className="border-b border-line pb-5">
          <h4 className="text-[0.95rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[1.05rem]">
            {caseStudy.projectTitle}
          </h4>
          <p className="mt-3 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/65 sm:text-[10px]">
            {caseStudy.overview.summary}
          </p>
        </header>

        <section className="space-y-3">
          <h4 className="text-[0.95rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[1.05rem]">
            3D Printing Process
          </h4>

          <div>
          <ProcessAccordion
            title="Prepare Geometry"
            signals={["Thin-wall 0.8 mm", "Download .py"]}
          >
            {prepareGeometry
              ? prepareGeometry.details.map((detail, index) => (
                  <DetailBlock
                    key={`prepare-${detail.type}-${index}`}
                    detail={detail}
                    script={caseStudy.script}
                  />
                ))
              : null}
          </ProcessAccordion>

          <ProcessAccordion
            title="Slice & Arrange"
            advanced
            signals={sliceArrange.map((block) => block.title)}
          >
            <div>
              {sliceArrange.map((block) => (
                <OptimizationAccordion
                  key={block.number}
                  number={block.number}
                  title={block.title}
                >
                  {block.details.map((detail, index) => (
                    <DetailBlock
                      key={`${block.number}-${detail.type}-${index}`}
                      detail={detail}
                      script={caseStudy.script}
                    />
                  ))}
                </OptimizationAccordion>
              ))}
            </div>
          </ProcessAccordion>

          <ProcessAccordion
            title="Print"
            signals={caseStudy.printerSpecs.map(
              (spec) => `${spec.label}: ${spec.value ?? "—"}`,
            )}
          >
            <SpecificationList
              specifications={caseStudy.printerSpecs}
              bordered={false}
            />
          </ProcessAccordion>

          <ProcessAccordion
            title="Demold"
            signals={[caseStudy.plasterMoldProduction.process]}
          >
            <p className="text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/65 sm:text-[10px]">
              {caseStudy.plasterMoldProduction.summary}
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-ink/45 sm:text-[10px]">
              {caseStudy.plasterMoldProduction.process}
            </p>
            <PlasterExample
              imageHref={caseStudy.plasterMoldProduction.imageHref}
              label={caseStudy.plasterMoldProduction.imageLabel}
            />
            <p className="text-[9px] font-semibold uppercase tracking-[0.1em] text-ink/40 sm:text-[10px]">
              Reference:{" "}
              <a
                href={caseStudy.plasterMoldProduction.referenceHref}
                target="_blank"
                rel="noreferrer"
                className="link-ref underline decoration-line underline-offset-[3px]"
              >
                {caseStudy.plasterMoldProduction.referenceLabel}
              </a>
            </p>
          </ProcessAccordion>
          </div>
        </section>

        {remainingEvidence.length > 0 ? (
          <section className="space-y-4 border-t border-line pt-5">
            <div className="grid grid-cols-1 gap-3">
              {remainingEvidence.map((item) => (
                <EvidencePlaceholder
                  key={item.label}
                  label={item.label}
                  description={item.description}
                  imageHref={item.imageHref}
                  downloadHref={item.downloadHref}
                  downloadFileName={item.downloadFileName}
                  downloadLabel={item.downloadLabel}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
