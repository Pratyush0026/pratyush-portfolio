interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, subtitle, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-fg">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-fg-muted text-base sm:text-lg">{subtitle}</p>}
    </div>
  );
}
