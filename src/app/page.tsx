import { ProjectGrid } from "@/components/project-grid";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <main className="w-full flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <ProjectGrid projects={projects} />
    </main>
  );
}
