"use client";

export const SELECT_SERVICE_EVENT = "rexsis:select-service";

/** Jumps to the contact form with this service already chosen. */
export function ServiceLink({
  service,
  className,
  children,
}: {
  service: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: service }))}
    >
      {children}
    </a>
  );
}
