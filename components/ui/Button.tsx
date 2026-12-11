import type { ComponentPropsWithoutRef } from "react";

const variants = {
  light: "bg-paper text-ink hover:bg-white",
  dark: "bg-ink text-paper hover:bg-cobalt",
  accent: "bg-cobalt text-white hover:bg-[#2a34b8]",
  outlineLight: "border border-paper/30 text-paper hover:border-paper hover:bg-paper/5",
  outlineDark: "border border-ink/30 text-ink hover:border-ink hover:bg-ink/5",
};

const sizes = {
  md: "min-h-12 px-6 text-[0.9375rem]",
  sm: "min-h-10 px-4 text-sm",
};

export type ButtonVariant = keyof typeof variants;

export function buttonClasses(variant: ButtonVariant, size: keyof typeof sizes = "md") {
  return `inline-flex items-center justify-center gap-2 rounded font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${sizes[size]} ${variants[variant]}`;
}

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: ButtonVariant;
  size?: keyof typeof sizes;
};

export function ButtonLink({ variant = "light", size, className = "", ...props }: ButtonLinkProps) {
  return <a className={`${buttonClasses(variant, size)} ${className}`} {...props} />;
}
