import { ProjectHeader } from "@/components/project-header";
import { ProjectMatrix } from "@/components/project-matrix";
import { portfolio, projects } from "@/content/projects";

export default function ProjectPage() {
  return (
    <main className="mx-auto w-full max-w-[1600px] overflow-x-hidden px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <ProjectHeader category={portfolio.category} title={portfolio.title} />
      <ProjectMatrix projects={projects} />
    </main>
  );
}
