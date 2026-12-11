import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

interface CtaBannerProps {
  title: string;
  action: string;
  tone: "light" | "dark";
}

export function CtaBanner({ title, action, tone }: CtaBannerProps) {
  const light = tone === "light";
  return (
    <div
      data-reveal="up"
      className={`mt-14 flex flex-col gap-6 border-t pt-8 sm:flex-row sm:items-center sm:justify-between ${
        light ? "border-ink/15" : "border-paper/15"
      }`}
    >
      <p className="display max-w-xl text-2xl leading-snug sm:text-[1.75rem]">{title}</p>
      <ButtonLink href="#contact" variant={light ? "dark" : "light"} className="shrink-0">
        {action}
        <ArrowRight aria-hidden className="size-4" />
      </ButtonLink>
    </div>
  );
}
