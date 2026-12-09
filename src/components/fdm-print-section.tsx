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
  script?: FdmCaseStudy["script"];
}) {
  switch (detail.type) {
    case "paragraph":
      return (
        <p className="text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink sm:text-[11px]">
          {detail.text}
        </p>
      );
    case "bullets":
      return (
        <ul className="space-y-1.5 pl-1">
          {detail.items.map((item) => (
            <li
              key={item}
              className="text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink sm:text-[11px]"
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
          <p className="mb-2 text-[10px] font-semibold tracking-[0.02em] text-ink/55 sm:text-[11px]">
            Design specifications
          </p>
          <ul className="space-y-1.5 pl-1">
            {detail.items.map((item) => (
              <li
                key={item}
                className="text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink sm:text-[11px]"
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
        <p className="px-0 py-2 text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink sm:text-[11px]">
          <span className="font-semibold">Result:</span> {detail.text}
        </p>
      );
    case "reference":
      return (
        <p className="text-[10px] font-medium leading-relaxed tracking-[0.01em] text-ink/45 sm:text-[11px]">
          Reference:{" "}
          <a
            href={detail.href}
            target="_blank"
            rel="noreferrer"
            className="link-ref inline break-words underline decoration-line underline-offset-[3px]"
          >
            {detail.label}
          </a>
        </p>
      );
    case "script":
      return script ? <ScriptDownload script={script} /> : null;
    case "download":
      return detail.href ? (
        <a
          href={detail.href}
          download={detail.fileName}
          className="link-ref inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink underline decoration-line underline-offset-[4px] sm:text-[11px]"
        >
          {detail.label}
        </a>
      ) : (
        <span className="inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45 underline decoration-line underline-offset-[4px] sm:text-[11px]">
          {detail.label}
          <span className="ml-2 no-underline">— forthcoming</span>
        </span>
      );
    default:
      return null;
  }
}

function isLeadEvidence(label: string, placement?: "lead" | "gallery") {
  if (placement === "lead") return true;
  if (placement === "gallery") return false;
  return label.includes("BUILD PLATE");
}

export function FdmPrintSection({ caseStudy }: FdmPrintSectionProps) {
  const leadEvidence = caseStudy.evidence.filter((item) =>
    isLeadEvidence(item.label, item.placement),
  );
  const remainingEvidence = caseStudy.evidence.filter(
    (item) => !isLeadEvidence(item.label, item.placement),
  );

  return (
    <div className="mt-5 flex flex-col gap-0">
      {leadEvidence.map((item) => (
        <EvidencePlaceholder
          key={item.label}
          label={item.label}
          description={item.description}
          imageHref={item.imageHref}
          downloadHref={item.downloadHref}
          downloadFileName={item.downloadFileName}
          downloadLabel={item.downloadLabel}
          size="model"
        />
      ))}

      <div className="flex flex-col gap-8 px-0 py-5 sm:py-6">
        <header className="border-b border-line pb-5">
          <h4 className="text-[0.95rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[1.05rem]">
            {caseStudy.projectTitle}
          </h4>
          <p className="mt-3 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/65 sm:text-[10px]">
            {caseStudy.overview.summary}
          </p>
        </header>

        <section>
          <h4 className="text-[0.95rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[1.05rem]">
            {caseStudy.printerSpecsHeading ?? "Print Specifications"}
          </h4>
          <div className="mt-3">
            <SpecificationList
              specifications={caseStudy.printerSpecs}
              bordered={false}
            />
          </div>
        </section>

        <section className="space-y-1">
          <h4 className="text-[0.95rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[1.05rem]">
            {caseStudy.adjustmentsHeading ?? "Print Adjustments"}
          </h4>
          <div className="mt-2">
            {caseStudy.optimizations.map((block) => (
              <OptimizationAccordion
                key={block.number}
                number={block.number}
                title={block.title}
                summary={block.summary}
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
          {caseStudy.printFileDownload ? (
            <a
              href={caseStudy.printFileDownload.href}
              download={caseStudy.printFileDownload.fileName}
              className="link-ref mt-4 inline-block text-[10px] font-bold uppercase tracking-[0.18em] text-ink underline decoration-line underline-offset-[4px] sm:text-[11px]"
            >
              {caseStudy.printFileDownload.label}
            </a>
          ) : null}
        </section>

        {caseStudy.plasterMoldProduction ? (
          <section className="border-t border-line pt-5">
            <ProcessAccordion
              title={caseStudy.plasterMoldProduction.title}
              signals={[caseStudy.plasterMoldProduction.process]}
            >
              <p className="text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/50 sm:text-[10px]">
                {caseStudy.plasterMoldProduction.summary}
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
          </section>
        ) : null}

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
