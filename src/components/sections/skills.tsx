import { SectionHeading } from "@/components/ui/section-heading";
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
        <SectionHeading eyebrow="03 — Skills" title={title} subtitle={subtitle} />

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(grouped).map(([category, skills]) => (
            <div key={category}>
              <p className="eyebrow mb-4">{category}</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill._id}
                    className={cn(
                      "inline-flex items-center rounded-full border px-3 py-1.5 text-sm transition-colors",
                      skill.featured
                        ? "border-brass/40 bg-brass/10 text-fg"
                        : "border-line text-fg-muted"
                    )}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
