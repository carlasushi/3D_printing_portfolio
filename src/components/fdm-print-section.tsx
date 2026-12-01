import type { FdmCaseStudy, OptimizationDetail } from "@/content/fdm-case-study";
import { CodeAccordion } from "@/components/code-accordion";
import { EvidencePlaceholder } from "@/components/evidence-placeholder";
import { OptimizationAccordion } from "@/components/optimization-accordion";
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
        <ul className="space-y-1.5 border-l border-line pl-3">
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
          <ul className="space-y-1.5 border-l border-line pl-3">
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
        <p className="border border-line bg-placeholder/50 px-3 py-2.5 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink sm:text-[10px]">
          <span className="font-bold">Result:</span> {detail.text}
        </p>
      );
    case "script":
      return <CodeAccordion script={script} />;
    default:
      return null;
  }
}

export function FdmPrintSection({ caseStudy }: FdmPrintSectionProps) {
  return (
    <div className="mt-5 flex flex-col gap-8 border border-line px-3 py-5 sm:px-4 sm:py-6">
      <header className="border-b border-line pb-5">
        <h4 className="text-[0.95rem] font-bold uppercase tracking-[0.12em] text-ink sm:text-[1.05rem]">
          {caseStudy.projectTitle}
        </h4>
        <p className="mt-3 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink/65 sm:text-[10px]">
          {caseStudy.description}
        </p>
      </header>

      <section>
        <h4 className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
          Printer Specifications
        </h4>
        <SpecificationList specifications={caseStudy.printerSpecs} />
      </section>

      <section className="space-y-3">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
          Print Optimization
        </h4>
        {caseStudy.optimizations.map((block) => (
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
      </section>

      <section className="space-y-4 border-t border-line pt-5">
        <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
          Visual Evidence
        </h4>
        <div className="grid grid-cols-1 gap-3">
          {caseStudy.evidence.map((item) => (
            <EvidencePlaceholder
              key={item.label}
              label={item.label}
              description={item.description}
            />
          ))}
        </div>
      </section>

      <section className="space-y-5 border-t border-line pt-5">
        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
            Fabrication Workflow
          </h4>
          <p className="mt-2 text-[9px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-ink sm:text-[10px]">
            {caseStudy.workflow}
          </p>
        </div>
        <div>
          <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
            Key Technical Skills
          </h4>
          <ul className="mt-2 space-y-1.5 border-l border-line pl-3">
            {caseStudy.skills.map((skill) => (
              <li
                key={skill}
                className="text-[9px] font-semibold uppercase tracking-[0.08em] text-ink sm:text-[10px]"
              >
                <span className="mr-2 text-ink/35">—</span>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
