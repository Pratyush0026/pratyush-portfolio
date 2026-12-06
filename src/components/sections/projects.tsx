"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard, type ProjectSummary } from "@/components/sections/project-card";
import { cn } from "@/lib/utils";

interface ProjectsProps {
  projects: ProjectSummary[];
  title: string;
  subtitle?: string;
}

export function Projects({ projects, title, subtitle }: ProjectsProps) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );
  const [active, setActive] = useState("All");

  if (!projects.length) return null;

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="border-t border-line py-20 sm:py-28">
      <div className="container-content">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="02 — Work" title={title} subtitle={subtitle} />

          {categories.length > 2 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={cn(
                    "focus-ring rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active === cat
                      ? "border-brass bg-brass/10 text-brass"
                      : "border-line text-fg-muted hover:text-fg"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </Reveal>

        <ul className="mt-10 divide-y divide-line border-t border-line">
          {filtered.map((project, i) => (
            <Reveal key={project._id} as="li">
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
