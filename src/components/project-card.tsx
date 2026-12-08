import Link from "next/link";
import type { Project } from "@/content/projects";
import { ModelViewer } from "@/components/model-viewer";

type ProjectCardProps = {
  project: Project;
};

const mediaClassName = "aspect-[3/4] w-full";

export function ProjectCard({ project }: ProjectCardProps) {
  const href = `/projects/${project.id}`;

  return (
    <article className="group flex h-full flex-col">
      <div className={`relative overflow-hidden bg-placeholder ${mediaClassName}`}>
        {project.coverGlb ? (
          <ModelViewer
            src={project.coverGlb}
            label={project.title}
            initialView={project.coverView}
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <Link href={href} className="absolute inset-0 block">
            {project.coverHref ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={project.coverHref}
                alt={project.title}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full items-end p-4">
                <p className="text-[0.72rem] uppercase tracking-[-0.01em] text-ink/35">
                  Image forthcoming
                </p>
              </div>
            )}
          </Link>
        )}
      </div>

      <div className="space-y-1.5 pt-3">
        <Link href={href} className="block space-y-1.5">
          <h2 className="text-[0.92rem] font-medium uppercase leading-snug tracking-[-0.015em] text-ink underline decoration-transparent underline-offset-[5px] transition-colors duration-200 group-hover:decoration-ink">
            {project.title}
            {project.teaser ? (
              <>
                <span className="text-ink/35"> — </span>
                <span className="font-normal text-ink/70 no-underline">
                  {project.teaser}
                </span>
              </>
            ) : null}
          </h2>

          {project.series ? (
            <p className="text-[0.78rem] uppercase tracking-[-0.01em] text-ink/45">
              {project.series}
            </p>
          ) : null}

          {project.signals && project.signals.length > 0 ? (
            <p className="pt-1 text-[0.78rem] uppercase tracking-[-0.01em] text-ink">
              {project.signals[0]}
            </p>
          ) : null}
        </Link>

        <Link
          href={href}
          className="link-ref inline-block pt-2 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-ink underline decoration-line underline-offset-[4px] transition-opacity duration-200 hover:opacity-55"
        >
          View project
        </Link>
      </div>
    </article>
  );
}
