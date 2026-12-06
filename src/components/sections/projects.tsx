"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, VIEWPORT, rise, stagger } from "@/components/ui/reveal";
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
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="02 — Work" title={title} subtitle={subtitle} />

          {categories.length > 2 && (
            <Reveal delay={0.3} className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  aria-pressed={active === cat}
                  className={cn(
                    "focus-ring relative rounded-full border border-line px-3.5 py-1.5 text-xs font-medium transition-colors",
                    active === cat ? "text-brass" : "text-fg-muted hover:text-fg"
                  )}
                >
                  {active === cat && (
                    <motion.span
                      layoutId="project-filter"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      className="absolute -inset-px rounded-full border border-brass bg-brass/10"
                    />
                  )}
                  <span className="relative">{cat}</span>
                </button>
              ))}
            </Reveal>
          )}
        </div>

        <motion.ul
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-10 border-t border-line"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.li
                key={project._id}
                layout
                variants={rise}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
                className="border-b border-line last:border-b-0"
              >
                <ProjectCard project={project} index={i} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
