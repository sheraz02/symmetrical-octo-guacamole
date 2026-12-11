/**
 * Brand, contact and navigation details.
 * Fill in the empty strings and the site turns them into real links.
 */
import type { BrandIconName } from "@/lib/brand-paths";

export const site = {
  name: "REXSIS",
  url: "https://rexsis.com",
  title: "REXSIS — Web Development & AI Solutions",
  description:
    "REXSIS helps businesses build a powerful digital presence through modern website development, scalable web applications, and intelligent AI solutions.",
  tagline: "Build your digital presence. Automate your business. Grow with technology.",
} as const;

export const contactDetails = {
  email: "sheraz.ahmad8814@gmail.com", // e.g. "hello@rexsis.com"
  phone: "+92 315 5488814", // e.g. "+92 300 0000000"
  whatsapp: "https://wa.me/+923155488814", // full link, e.g. "https://wa.me/923000000000"
  location: "8th Floor, Serene Tower, DHA Multan, Pakistan.", // e.g. "Karachi, Pakistan"
};

type SocialLink = {
  label: string;
  icon: BrandIconName;
  href: string;
};


export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/rexsis" },
  // { label: "GitHub", icon: "github", href: "" },
  // { label: "X", icon: "x", href: "" },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/rexsis.ai" },
] as const;

export const navLinks = [
  { label: "Home", id: "home" },
  { label: "Services", id: "services" },
  { label: "Technologies", id: "technologies" },
  { label: "Our Work", id: "work" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
] as const;
