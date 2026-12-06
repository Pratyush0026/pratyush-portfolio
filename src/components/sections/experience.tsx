import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Tag } from "@/components/ui/link-button";
import { formatDateRange } from "@/lib/utils";

interface ExperienceItem {
  _id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
  achievements: string[];
  technologies: string[];
  url?: string;
}

interface ExperienceProps {
  items: ExperienceItem[];
  title: string;
  subtitle?: string;
}

export function Experience({ items, title, subtitle }: ExperienceProps) {
  if (!items?.length) return null;

  return (
    <section id="experience" className="py-20 sm:py-28 border-t border-line">
      <div className="container-content">
        <Reveal>
          <SectionHeading eyebrow="04 — Experience" title={title} subtitle={subtitle} />
        </Reveal>

        <div className="mt-14 space-y-10">
          {items.map((item) => (
            <Reveal
              key={item._id}
              className="grid gap-4 border-b border-line pb-10 last:border-none lg:grid-cols-[220px_1fr]"
            >
              <div>
                <p className="font-mono text-xs text-fg-muted">
                  {formatDateRange(item.startDate, item.endDate, item.current)}
                </p>
                {item.location && <p className="mt-1 text-xs text-fg-muted">{item.location}</p>}
              </div>

              <div>
                <h3 className="font-display text-xl font-medium text-fg">
                  {item.role} <span className="text-fg-muted">· {item.company}</span>
                </h3>
                {item.description && (
                  <p className="mt-2 text-sm text-fg-muted">{item.description}</p>
                )}
                {item.achievements?.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {item.achievements.map((a, idx) => (
                      <li key={idx} className="flex gap-2 text-sm text-fg">
                        <span className="text-brass">–</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.technologies?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.technologies.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
