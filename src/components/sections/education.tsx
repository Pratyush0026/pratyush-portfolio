import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { formatDateRange } from "@/lib/utils";

interface EducationItem {
  _id: string;
  institution: string;
  degree: string;
  field?: string;
  location?: string;
  startDate: string;
  endDate?: string;
  grade?: string;
  description?: string;
}

interface EducationProps {
  items: EducationItem[];
  title: string;
  subtitle?: string;
}

export function Education({ items, title, subtitle }: EducationProps) {
  if (!items?.length) return null;

  return (
    <section id="education" className="py-20 sm:py-28 border-t border-line">
      <div className="container-content">
        <Reveal>
          <SectionHeading eyebrow="07 — Education" title={title} subtitle={subtitle} />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {items.map((item) => (
            <Reveal key={item._id} className="rounded-xl border border-line p-5">
              <p className="font-mono text-xs text-fg-muted">
                {formatDateRange(item.startDate, item.endDate)}
              </p>
              <h3 className="mt-2 font-display text-lg font-medium text-fg">
                {item.institution}
              </h3>
              <p className="mt-1 text-sm text-fg-muted">
                {item.degree}
                {item.field ? ` · ${item.field}` : ""}
              </p>
              {item.grade && <p className="mt-2 text-sm text-brass">{item.grade}</p>}
              {item.location && <p className="mt-1 text-xs text-fg-muted">{item.location}</p>}
              {item.description && (
                <p className="mt-3 text-sm text-fg-muted">{item.description}</p>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
