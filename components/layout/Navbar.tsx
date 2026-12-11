"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "@/lib/site";
import { brandPaths } from "@/lib/brand-paths";
import { BrandIcon } from "../ui/BrandIcon";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for the section crossing the upper part of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // While the mobile menu is open: lock the page, close on Escape or resize.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();

    document.documentElement.style.overflow = "hidden";
    behind.forEach((element) => (element.inert = true));
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);

    return () => {
      document.documentElement.style.overflow = "";
      behind.forEach((element) => (element.inert = false));
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-paper/10 bg-ink/95 backdrop-blur-sm" : "border-transparent"
      }`}
    >
      <nav aria-label="Main" className="container-x flex h-18 items-center justify-between">
        <a href="#home" onClick={() => setOpen(false)} aria-label="REXSIS, back to top">
          <Logo />
        </a>

        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                className={`relative py-2 text-sm transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-periwinkle after:transition-transform after:duration-300 hover:text-paper hover:after:scale-x-100 ${
                  active === link.id ? "text-paper after:scale-x-100" : "text-fog after:scale-x-0"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ButtonLink href="https://calendly.com/sheraz-ahmad8814/30min" target="_blank" size="sm" onClick={() => setOpen(false)}>
            Book Your Meeting
          </ButtonLink>
          <button
            type="button"
            className="grid size-11 place-items-center rounded lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ink transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="container-x pb-12 pt-4">
          {navLinks.map((link, index) => (
            <li
              key={link.id}
              className={`border-b border-paper/10 ${open ? "menu-item" : ""}`}
              style={{ animationDelay: `${index * 45}ms` }}
            >
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="display block py-4 text-3xl"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
