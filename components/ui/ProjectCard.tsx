import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/content/projects";

export function ProjectCard({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <article className={`group relative ${className}`}>
      <div data-reveal="image">
        <div className="relative aspect-[16/11] overflow-hidden rounded-md border border-paper/12 bg-graphite transition-colors duration-300 group-hover:border-paper/40">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(min-width: 1312px) 720px, (min-width: 768px) 58vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
          />
          {project.placeholder && (
            <span className="absolute left-3 top-3 rounded-sm bg-paper px-2.5 py-1 text-xs font-semibold text-ink">
              Placeholder project
            </span>
          )}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="display text-2xl">{project.name}</h3>
        <p className="text-sm text-periwinkle">{project.category}</p>
      </div>
      <p className="mt-2 max-w-xl leading-relaxed text-fog">{project.description}</p>
      <ul aria-label="Technologies used" className="mt-4 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <li key={technology} className="rounded-sm border border-paper/18 px-2.5 py-1 text-[0.8125rem] text-paper/85">
            {technology}
          </li>
        ))}
      </ul>
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-4 after:absolute after:inset-0 hover:underline"
        >
          View Project
          <span className="sr-only">: {project.name} (opens in a new tab)</span>
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
    </article>
  );
}
