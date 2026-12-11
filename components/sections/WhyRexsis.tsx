import { advantages } from "@/lib/content/company";

// Small diagrams, one per advantage, in the same order as the content.
const glyphs = [
  <g key="focus">
    <circle cx="32" cy="32" r="26" />
    <circle cx="32" cy="32" r="14" />
    <circle cx="32" cy="32" r="4" fill="currentColor" />
  </g>,
  <g key="modern">
    <path d="M32 6 58 20 32 34 6 20Z" />
    <path d="m6 32 26 14 26-14M6 44l26 14 26-14" />
  </g>,
  <g key="scale">
    <rect x="6" y="40" width="18" height="18" />
    <rect x="6" y="22" width="36" height="36" />
    <rect x="6" y="6" width="52" height="52" />
  </g>,
  <g key="end">
    <path d="M12 32h40" />
    <circle cx="10" cy="32" r="5" />
    <circle cx="32" cy="32" r="5" />
    <circle cx="54" cy="32" r="5" fill="currentColor" />
  </g>,
];

// Each block sits one step higher than the last: the "growth" staircase.
const steps = ["lg:mt-48", "lg:mt-32", "lg:mt-16", "lg:mt-0"];

export function WhyRexsis() {
  return (
    <section id="why" aria-labelledby="why-title" className="section-y bg-ink">
      <div className="container-x">
        <h2 id="why-title" data-reveal="up" className="display h-section max-w-[15ch]">
          More Than Development. We Build Solutions.
        </h2>
        <ul className="mt-14 grid gap-x-6 sm:grid-cols-2 lg:-mt-6 lg:grid-cols-4 lg:items-start">
          {advantages.map((advantage, index) => (
            <li
              key={advantage.title}
              data-reveal="up"
              className={steps[index]}
              style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
            >
              <div className="group relative border-t border-paper/20 pb-10 pt-8 lg:min-h-72">
                <span
                  aria-hidden
                  className="absolute -top-px left-0 h-px w-12 bg-periwinkle transition-all duration-500 ease-out-soft group-hover:w-full"
                />
                <svg
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  className="size-16 text-periwinkle transition-transform duration-500 ease-out-soft group-hover:-translate-y-1"
                >
                  {glyphs[index]}
                </svg>
                <h3 className="display mt-8 text-xl leading-snug">{advantage.title}</h3>
                <p className="mt-3 leading-relaxed text-fog">{advantage.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
