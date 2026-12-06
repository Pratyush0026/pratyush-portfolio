"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Tag } from "@/components/ui/link-button";
import { VIEWPORT, stagger } from "@/components/ui/reveal";

export interface ProjectSummary {
  _id: string;
  slug: string;
  title: string;
  shortDescription: string;
  technologies: string[];
  category: string;
  date?: string;
  status: string;
}

interface ProjectCardProps {
  project: ProjectSummary;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const figure = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="focus-ring group grid gap-8 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg-alt transition-[border-color,box-shadow] duration-500 group-hover:border-brass/40 group-hover:shadow-xl group-hover:shadow-brass/5">
        <PipelineFigure steps={project.technologies.slice(0, 4)} />
        <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
          Fig. {figure}
        </span>
      </div>

      <div>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
          {project.date && <span>{project.date}</span>}
          <span className="h-px w-6 bg-line transition-all duration-500 group-hover:w-10 group-hover:bg-brass" />
          <span className="text-brass">{project.category}</span>
          {project.status === "in-progress" && (
            <span className="rounded-full border border-emerald-500/40 px-2 py-0.5 text-emerald-500">
              Building
            </span>
          )}
        </div>

        <h3 className="mt-4 flex items-start gap-2 font-display text-3xl font-medium tracking-tight text-fg sm:text-4xl">
          {project.title}
          <ArrowUpRight
            size={22}
            className="mt-1.5 shrink-0 text-fg-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brass"
          />
        </h3>
        <p className="mt-3 max-w-lg leading-relaxed text-fg-muted">{project.shortDescription}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 6).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <p className="mt-6 text-sm font-medium text-fg underline decoration-line underline-offset-4 transition-colors group-hover:decoration-brass">
          Read the case study
        </p>
      </div>
    </Link>
  );
}

const chip: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 320, damping: 22 } },
};

const arrow: Variants = {
  hidden: { opacity: 0, x: -6 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

function PipelineFigure({ steps }: { steps: string[] }) {
  return (
    <div className="hero-grid absolute inset-0 flex items-center justify-center p-8">
      <motion.ol
        variants={stagger(0.12, 0.2)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-wider"
      >
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <motion.span
              variants={chip}
              className="rounded-md border border-line bg-bg px-2.5 py-1.5 text-fg shadow-sm transition-colors duration-300 group-hover:border-brass/60"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {step}
            </motion.span>
            {i < steps.length - 1 && (
              <motion.span variants={arrow} className="text-brass">
                →
              </motion.span>
            )}
          </li>
        ))}
      </motion.ol>
    </div>
  );
}
