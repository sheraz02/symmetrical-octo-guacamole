import { CtaBanner } from "@/components/ui/CtaBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services, type ServiceId } from "@/lib/content/services";

// Wide and narrow cards alternate down the 12-column grid.
const spans: Record<ServiceId, string> = {
  website: "lg:col-span-7",
  "web-app": "lg:col-span-5",
  ai: "lg:col-span-5",
  backend: "lg:col-span-7",
  cloud: "lg:col-span-6",
  "ai-integration": "lg:col-span-6",
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="on-light section-y bg-paper text-ink">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          tone="light"
          title="Technology That Moves Your Business Forward."
          intro="Six ways we help, from your first website to AI inside the systems you already run."
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              featured={service.id === "ai"}
              className={spans[service.id]}
              delay={(index % 2) * 90}
            />
          ))}
        </div>
        <CtaBanner tone="light" title="Not sure which one you need? Describe the problem." action="Start a conversation" />
      </div>
    </section>
  );
}
