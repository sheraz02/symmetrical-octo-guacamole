interface SectionHeadingProps {
  id: string;
  title: string;
  intro?: string;
  tone: "light" | "dark";
  className?: string;
}

/** `tone` is the background the heading sits on. */
export function SectionHeading({ id, title, intro, tone, className = "" }: SectionHeadingProps) {
  return (
    <div data-reveal="up" className={`grid gap-6 lg:grid-cols-12 lg:items-end ${className}`}>
      <h2 id={id} className="display h-section max-w-[21ch] lg:col-span-8">
        {title}
      </h2>
      {intro && (
        <p
          className={`max-w-md text-lg leading-relaxed lg:col-span-4 ${
            tone === "light" ? "text-stone" : "text-fog"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
