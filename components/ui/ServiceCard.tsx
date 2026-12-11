import { ArrowUpRight } from "lucide-react";
import { ServiceLink } from "@/components/ui/ServiceLink";
import type { Service } from "@/lib/content/services";

export function ServiceCard({
  service,
  featured = false,
  className = "",
  delay = 0,
}: {
  service: Service;
  featured?: boolean;
  className?: string;
  delay?: number;
}) {
  const Icon = service.icon;
  return (
    <div data-reveal="up" className={className} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-md border p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out-soft hover:-translate-y-1 sm:p-8 ${
          featured
            ? "border-ink bg-ink text-paper hover:shadow-[0_24px_48px_-24px_rgba(17,17,17,0.6)]"
            : "border-ink/12 bg-white/60 hover:border-ink/40 hover:shadow-[0_24px_48px_-28px_rgba(17,17,17,0.35)]"
        }`}
      >
        <span
          aria-hidden
          className={`absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-out-soft group-hover:scale-x-100 ${
            featured ? "bg-periwinkle" : "bg-cobalt"
          }`}
        />
        <Icon aria-hidden strokeWidth={1.4} className={`size-9 ${featured ? "text-periwinkle" : "text-cobalt"}`} />
        <h3 className="display mt-10 text-2xl leading-tight sm:text-[1.65rem]">{service.title}</h3>
        <p className={`mt-3 max-w-lg leading-relaxed ${featured ? "text-fog" : "text-stone"}`}>
          {service.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-8">
          <ul aria-label="Technologies" className="flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <li
                key={tag}
                className={`rounded-sm border px-2.5 py-1 text-[0.8125rem] ${
                  featured ? "border-paper/20 text-paper/85" : "border-ink/15 text-ink/80"
                }`}
              >
                {tag}
              </li>
            ))}
          </ul>
          {/* The link is stretched over the whole card. */}
          <ServiceLink
            service={service.title}
            className={`grid size-10 shrink-0 place-items-center rounded border transition-colors after:absolute after:inset-0 ${
              featured
                ? "border-paper/25 group-hover:border-paper group-hover:bg-paper group-hover:text-ink"
                : "border-ink/20 group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
            }`}
          >
            <ArrowUpRight aria-hidden className="size-4" />
            <span className="sr-only">Ask about {service.title}</span>
          </ServiceLink>
        </div>
      </article>
    </div>
  );
}
