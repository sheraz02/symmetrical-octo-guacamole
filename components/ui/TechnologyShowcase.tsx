import { BrandIcon } from "@/components/ui/BrandIcon";
import type { TechnologyGroup } from "@/lib/content/technologies";

/** One band per layer of the stack, with tiles that share the band's width. */
export function TechnologyShowcase({ groups }: { groups: TechnologyGroup[] }) {
  return (
    <div className="border-t border-ink/15">
      {groups.map((group) => {
        const single = group.items.length === 1;
        return (
          <div key={group.category} data-reveal="up" className="grid gap-5 border-b border-ink/15 py-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <h3 className="display text-xl leading-snug">{group.category}</h3>
              <p className="mt-1.5 text-[0.9375rem] text-stone">{group.summary}</p>
            </div>
            <ul
              className={`grid gap-px overflow-hidden rounded-md border border-ink/12 bg-ink/12 lg:col-span-9 lg:auto-cols-fr lg:grid-flow-col ${
                single ? "" : "sm:grid-cols-2"
              }`}
            >
              {group.items.map((item, index) => (
                <li
                  key={item.name}
                  className={`group flex items-center gap-4 bg-paper p-5 transition-colors duration-300 hover:bg-ink hover:text-paper ${
                    single ? "" : "lg:flex-col lg:items-start lg:gap-8"
                  } ${
                    // An odd last tile fills its row on two-column screens.
                    !single && group.items.length % 2 === 1 && index === group.items.length - 1
                      ? "sm:col-span-2 lg:col-span-1"
                      : ""
                  }`}
                >
                  <BrandIcon
                    name={item.icon}
                    className="size-9 shrink-0 transition-transform duration-300 ease-out-soft group-hover:-translate-y-1 group-hover:text-periwinkle"
                  />
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="mt-0.5 text-sm leading-snug text-stone transition-colors group-hover:text-fog">
                      {item.use}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
