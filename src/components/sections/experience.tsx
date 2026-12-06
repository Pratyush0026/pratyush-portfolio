import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { ScrollLine } from "@/components/ui/scroll-line";
import { Tag } from "@/components/ui/link-button";
import { cn, formatDateRange } from "@/lib/utils";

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
        <SectionHeading eyebrow="04 — Experience" title={title} subtitle={subtitle} />

        <div className="relative mt-14 pl-6 sm:pl-10">
          <ScrollLine className="bottom-0 left-0 top-1" />
          <div className="space-y-10">
            {items.map((item) => (
              <Reveal
                key={item._id}
                className="relative grid gap-4 border-b border-line pb-10 last:border-none lg:grid-cols-[220px_1fr]"
              >
                <TimelineDot current={item.current} />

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
                    <Stagger as="ul" gap={0.06} delay={0.2} className="mt-3 space-y-1.5">
                      {item.achievements.map((a, idx) => (
                        <StaggerItem key={idx} as="li" className="flex gap-2 text-sm text-fg">
                          <span className="text-brass">–</span>
                          <span>{a}</span>
                        </StaggerItem>
                      ))}
                    </Stagger>
                  )}
                  {item.technologies?.length > 0 && (
                    <Stagger gap={0.03} delay={0.3} className="mt-4 flex flex-wrap gap-2">
                      {item.technologies.map((t) => (
                        <StaggerItem key={t} effect="pop">
                          <Tag>{t}</Tag>
                        </StaggerItem>
                      ))}
                    </Stagger>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineDot({ current }: { current: boolean }) {
  return (
    <span
      aria-hidden
      className="absolute -left-6 top-1 flex h-2.5 w-2.5 -translate-x-1/2 sm:-left-10"
    >
      {current && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-60" />
      )}
      <span
        className={cn(
          "relative h-2.5 w-2.5 rounded-full border border-brass",
          current ? "bg-brass" : "bg-bg"
        )}
      />
    </span>
  );
}
