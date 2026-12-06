import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface SkillItem {
  _id: string;
  name: string;
  category: string;
  featured: boolean;
}

interface SkillsProps {
  items: SkillItem[];
  title: string;
  subtitle?: string;
}

export function Skills({ items, title, subtitle }: SkillsProps) {
  if (!items?.length) return null;

  const grouped = items.reduce<Record<string, SkillItem[]>>((acc, skill) => {
    acc[skill.category] = acc[skill.category] || [];
    acc[skill.category].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="py-20 sm:py-28 border-t border-line">
      <div className="container-content">
        <SectionHeading eyebrow="05 — Skills" title={title} subtitle={subtitle} />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(grouped).map(([category, skills]) => (
            <Stagger key={category} gap={0.04} delay={0.1}>
              <StaggerItem>
                <p className="eyebrow mb-4">{category}</p>
              </StaggerItem>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <StaggerItem key={skill._id} effect="pop">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-3 py-1.5 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brass/60 hover:text-fg",
                        skill.featured
                          ? "border-brass/40 bg-brass/10 text-fg"
                          : "border-line text-fg-muted"
                      )}
                    >
                      {skill.name}
                    </span>
                  </StaggerItem>
                ))}
              </div>
            </Stagger>
          ))}
        </div>
      </div>
    </section>
  );
}
