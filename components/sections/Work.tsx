import { CtaBanner } from "@/components/ui/CtaBanner";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/content/projects";

// Repeats every four projects: wide, narrow, narrow, wide.
const layout = ["md:col-span-7", "md:col-span-5 md:mt-24", "md:col-span-5", "md:col-span-7 md:mt-24"];

export function Work() {
  const hasPlaceholders = projects.some((project) => project.placeholder);
  return (
    <section id="work" aria-labelledby="work-title" className="section-y bg-ink">
      <div className="container-x">
        <SectionHeading
          id="work-title"
          tone="dark"
          title="Turning Ideas Into Digital Products."
          intro={
            hasPlaceholders
              ? "Case studies are on their way. The projects marked as placeholders show where they will appear."
              : "A selection of what we have designed and built."
          }
        />
        <div className="mt-14 grid gap-x-6 gap-y-16 md:grid-cols-12 lg:gap-x-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} className={layout[index % layout.length]} />
          ))}
        </div>
        <CtaBanner tone="dark" title="Your project could be the next one here." action="Start a Project" />
      </div>
    </section>
  );
}
