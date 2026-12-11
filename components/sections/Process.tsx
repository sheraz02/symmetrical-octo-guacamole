import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/content/company";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="on-light section-y bg-paper text-ink">
      <div className="container-x">
        <SectionHeading id="process-title" tone="light" title="A Clear Path From Idea to Launch." />
        <div className="relative mt-16">
          {/* Rail: vertical on small screens, drawn left to right on large ones. */}
          <span aria-hidden className="absolute bottom-6 left-[1.1875rem] top-2 w-px bg-ink/20 lg:hidden" />
          <div aria-hidden data-reveal="line" className="absolute inset-x-0 top-5 hidden lg:block">
            <div className="h-px origin-left bg-ink/30" />
          </div>
          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                data-reveal="up"
                className="group relative flex gap-6 lg:block"
                style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
              >
                <span
                  aria-hidden
                  className="relative grid size-10 shrink-0 rotate-45 place-items-center rounded-sm border border-ink/40 bg-paper transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white"
                >
                  <span className="-rotate-45 text-sm font-semibold">{index + 1}</span>
                </span>
                <div className="lg:mt-9">
                  <h3 className="display text-xl">{step.title}</h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-stone">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
