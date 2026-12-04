import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/project-detail";
import { getProjectById, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return {};
  return {
    title: project.title,
    description: project.teaser,
  };
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="w-full flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <Suspense fallback={null}>
        <ProjectContent params={params} />
      </Suspense>
    </main>
  );
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
