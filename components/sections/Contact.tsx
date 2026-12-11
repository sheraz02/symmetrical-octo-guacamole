import { ContactForm } from "@/components/ui/ContactForm";
import { ContactMethods } from "@/components/ui/ContactMethods";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y bg-cobalt text-white">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="display h-section max-w-[13ch]">
            Have an Idea? Let&rsquo;s Make It Happen.
          </h2>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-white/85">
            Whether you need a new website, a powerful web application, or an AI-powered business
            solution, let&rsquo;s discuss how we can help.
          </p>
          <div className="mt-10 border-t border-white/25 pt-8">
            <h3 className="mb-4 font-semibold">Other ways to reach us</h3>
            <ContactMethods />
          </div>
        </div>
        <div className="on-light rounded-md bg-paper p-5 text-ink sm:p-8 lg:col-span-7 lg:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
