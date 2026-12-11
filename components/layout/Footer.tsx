import { ServiceLink } from "@/components/ui/ServiceLink";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Logo } from "@/components/ui/Logo";
import { ContactMethods } from "@/components/ui/ContactMethods";
import { services } from "@/lib/content/services";
import { navLinks, site, socialLinks } from "@/lib/site";

const linkClass = "inline-block py-1.5 text-fog transition-colors hover:text-paper";

export function Footer() {
  return (
    <footer className="border-t border-paper/10 bg-ink text-[0.9375rem]">
      <div className="container-x grid gap-x-8 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <a href="#home" aria-label="REXSIS, back to top" className="inline-block">
            <Logo />
          </a>
          <p className="mt-5 max-w-xs leading-relaxed text-fog">
            A technology studio for websites, web applications and AI solutions. {site.tagline}
          </p>
          <ul className="mt-6 flex gap-2">
            {socialLinks.map((social) => {
              const box = "grid size-11 place-items-center rounded border border-paper/15";
              return (
                <li key={social.label}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`${box} transition-colors hover:border-paper hover:bg-paper hover:text-ink`}
                    >
                      <BrandIcon name={social.icon} className="size-4" />
                    </a>
                  ) : (
                    <span title={`${social.label} link coming soon`} className={`${box} text-paper/35`}>
                      <BrandIcon name={social.icon} className="size-4" />
                      <span className="sr-only">{social.label} link coming soon</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="mb-3 font-semibold">Navigate</h2>
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="mb-3 font-semibold">Services</h2>
          <ul>
            {services.map((service) => (
              <li key={service.id}>
                <ServiceLink service={service.title} className={linkClass}>
                  {service.title}
                </ServiceLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="mb-3 font-semibold">Contact</h2>
          <ContactMethods />
        </div>
      </div>

      <div className="container-x border-t border-paper/10 py-6 text-sm text-fog">
        © {new Date().getFullYear()} REXSIS. All rights reserved.
      </div>
    </footer>
  );
}
