import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechnologyShowcase } from "@/components/ui/TechnologyShowcase";
import { technologyGroups } from "@/lib/content/technologies";

export function Technologies() {
  return (
    <section id="technologies" aria-labelledby="technologies-title" className="on-light section-y bg-paper text-ink">
      <div className="container-x">
        <SectionHeading
          id="technologies-title"
          tone="light"
          title="Built With Modern Technologies."
          intro="Proven, widely supported tools, so your product stays maintainable long after launch."
          className="mb-14"
        />
        <TechnologyShowcase groups={technologyGroups} />
      </div>
    </section>
  );
}
