import Image from "next/image";
import Link from "next/link";
import { Github, ArrowUpRight, Folder } from "lucide-react";
import { Tag } from "@/components/ui/link-button";

interface ProjectCardProps {
  project: {
    slug: string;
    title: string;
    shortDescription: string;
    technologies: string[];
    category: string;
    coverImage?: string;
    githubUrl?: string;
    liveUrl?: string;
    status: string;
  };
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="focus-ring group flex flex-col overflow-hidden rounded-xl border border-line transition-colors hover:border-brass/50"
    >
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-bg-alt">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <Folder size={32} className="text-fg-muted/40" />
        )}
        <span className="absolute left-3 top-3 rounded-full bg-bg/90 px-2.5 py-1 text-[11px] font-medium text-fg-muted backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-medium text-fg">{project.title}</h3>
          <ArrowUpRight
            size={16}
            className="mt-1 shrink-0 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brass"
          />
        </div>
        <p className="mt-2 flex-1 text-sm text-fg-muted">{project.shortDescription}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        {project.githubUrl && (
          <div className="mt-4 flex items-center gap-1.5 text-xs text-fg-muted">
            <Github size={13} /> View source
          </div>
        )}
      </div>
    </Link>
  );
}
