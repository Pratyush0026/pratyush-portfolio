"use client";

import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/sections/project-card";
import { cn } from "@/lib/utils";

interface ProjectsProps {
  projects: {
    _id: string;
    slug: string;
    title: string;
    shortDescription: string;
    technologies: string[];
    category: string;
    coverImage?: string;
    githubUrl?: string;
    liveUrl?: string;
    status: string;
  }[];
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
    <section id="projects" className="py-20 sm:py-28 border-t border-line">
      <div className="container-content">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="06 — Projects" title={title} subtitle={subtitle} />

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
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
