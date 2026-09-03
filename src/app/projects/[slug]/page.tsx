import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Github, ExternalLink, Folder } from "lucide-react";
import { connectDB, withDbRetry } from "@/lib/db";
import Project from "@/models/Project";
import { Tag } from "@/components/ui/link-button";

export const dynamic = "force-dynamic";

async function getProject(slug: string) {
  return withDbRetry(async () => {
    await connectDB();
    return Project.findOne({ slug, published: true }).lean();
  });
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const project = await getProject(params.slug);
  if (!project) return { title: "Project not found" };

  const p = project as unknown as { title: string; shortDescription: string; coverImage?: string };
  return {
    title: p.title,
    description: p.shortDescription,
    openGraph: {
      title: p.title,
      description: p.shortDescription,
      images: p.coverImage ? [p.coverImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.shortDescription,
    },
  };
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await getProject(params.slug);
  if (!project) notFound();

  const p = project as unknown as {
    title: string;
    shortDescription: string;
    description?: string;
    problem?: string;
    solution?: string;
    challenges?: string;
    results?: string;
    learnings?: string;
    technologies: string[];
    category: string;
    githubUrl?: string;
    liveUrl?: string;
    coverImage?: string;
    gallery: string[];
    role?: string;
    teamSize?: string;
    date?: string;
  };

  const sections: { heading: string; body?: string }[] = [
    { heading: "The problem", body: p.problem },
    { heading: "The approach", body: p.solution },
    { heading: "Challenges", body: p.challenges },
    { heading: "Results", body: p.results },
    { heading: "Learnings", body: p.learnings },
  ].filter((s) => s.body);

  return (
    <article className="py-16 sm:py-20">
      <div className="container-content">
        <Link
          href="/#projects"
          className="focus-ring inline-flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg"
        >
          <ArrowLeft size={14} /> Back to projects
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="eyebrow mb-3">{p.category}</p>
            <h1 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
              {p.title}
            </h1>
            <p className="mt-4 text-lg text-fg-muted">{p.shortDescription}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {p.technologies.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg hover:opacity-85"
                >
                  Live demo <ExternalLink size={14} />
                </a>
              )}
              {p.githubUrl && (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-brass hover:text-brass"
                >
                  <Github size={14} /> GitHub
                </a>
              )}
            </div>
          </div>

          <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-bg-alt">
            {p.coverImage ? (
              <Image src={p.coverImage} alt={p.title} fill className="object-cover" />
            ) : (
              <Folder size={40} className="text-fg-muted/40" />
            )}
          </div>
        </div>

        {(p.role || p.teamSize || p.date) && (
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-line pt-8 sm:grid-cols-3">
            {p.role && (
              <div>
                <p className="eyebrow mb-1">Role</p>
                <p className="text-sm text-fg">{p.role}</p>
              </div>
            )}
            {p.teamSize && (
              <div>
                <p className="eyebrow mb-1">Team</p>
                <p className="text-sm text-fg">{p.teamSize}</p>
              </div>
            )}
            {p.date && (
              <div>
                <p className="eyebrow mb-1">Date</p>
                <p className="text-sm text-fg">{p.date}</p>
              </div>
            )}
          </div>
        )}

        {p.description && (
          <div className="mt-10 max-w-2xl border-t border-line pt-8">
            <p className="leading-relaxed text-fg-muted">{p.description}</p>
          </div>
        )}

        {sections.length > 0 && (
          <div className="mt-4 grid gap-10 border-t border-line pt-8 sm:grid-cols-2">
            {sections.map((s) => (
              <div key={s.heading}>
                <p className="eyebrow mb-2">{s.heading}</p>
                <p className="leading-relaxed text-fg-muted">{s.body}</p>
              </div>
            ))}
          </div>
        )}

        {p.gallery?.length > 0 && (
          <div className="mt-10 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {p.gallery.map((img, i) => (
              <div key={i} className="relative aspect-[16/10] overflow-hidden rounded-xl bg-bg-alt">
                <Image src={img} alt={`${p.title} screenshot ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
