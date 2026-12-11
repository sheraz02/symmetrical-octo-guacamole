import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { StackArtwork } from "@/components/ui/StackArtwork";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-ink">
      {/* Isometric drafting grid, matching the angle of the artwork. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(30deg,#f5f3ed_0_1px,transparent_1px_64px),repeating-linear-gradient(-30deg,#f5f3ed_0_1px,transparent_1px_64px)] mask-[radial-gradient(70%_80%_at_80%_45%,#000,transparent)]"
      />
      <div className="container-x relative grid items-center gap-14 pb-20 pt-32 lg:min-h-[min(100svh,58rem)] lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-28">
        <div className="lg:col-span-7">
          <h1
            id="hero-title"
            className="display text-[clamp(2.25rem,0.9rem+4.1vw,4.25rem)] leading-[1.04]"
          >
            <span className="rise block">Building Digital Experiences.</span>
            <span className="rise block text-fog" style={{ animationDelay: "120ms" }}>
              Engineering Intelligent Solutions.
            </span>
          </h1>
          <p
            className="rise mt-7 max-w-xl text-lg leading-relaxed text-fog"
            style={{ animationDelay: "240ms" }}
          >
            We help businesses establish a powerful online presence through modern web development
            and AI-powered solutions designed to simplify operations, automate workflows, and
            accelerate growth.
          </p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "340ms" }}>
            <ButtonLink href="#contact">
              Start a Project
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href="#services" variant="outlineLight">
              Explore Our Services
            </ButtonLink>
          </div>
        </div>
        <div className="lg:col-span-5">
          <StackArtwork className="mx-auto h-auto w-full max-w-xl overflow-visible" />
        </div>
      </div>
    </section>
  );
}
