"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, BadgeCheck, X, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

interface GalleryEntry {
  _id: string;
  kind: "achievement" | "certification";
  title: string;
  subtitle: string;
  date?: string;
  description?: string;
  url?: string;
  image?: string;
}

interface AchievementsGalleryProps {
  achievements: {
    _id: string;
    title: string;
    organization: string;
    date?: string;
    description?: string;
    url?: string;
    image?: string;
  }[];
  certifications: {
    _id: string;
    name: string;
    issuer: string;
    date?: string;
    credentialUrl?: string;
    credentialId?: string;
    image?: string;
  }[];
  title: string;
  subtitle?: string;
}

export function AchievementsGallery({
  achievements,
  certifications,
  title,
  subtitle,
}: AchievementsGalleryProps) {
  const [active, setActive] = useState<GalleryEntry | null>(null);

  const entries: GalleryEntry[] = [
    ...achievements.map((a) => ({
      _id: a._id,
      kind: "achievement" as const,
      title: a.title,
      subtitle: a.organization,
      date: a.date,
      description: a.description,
      url: a.url,
      image: a.image,
    })),
    ...certifications.map((c) => ({
      _id: c._id,
      kind: "certification" as const,
      title: c.name,
      subtitle: c.issuer,
      date: c.date,
      description: c.credentialId ? `Credential ID: ${c.credentialId}` : undefined,
      url: c.credentialUrl,
      image: c.image,
    })),
  ];

  if (!entries.length) return null;

  return (
    <section id="achievements" className="py-20 sm:py-28 border-t border-line">
      <div className="container-content">
        <SectionHeading eyebrow="05 — Recognition" title={title} subtitle={subtitle} />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <button
              key={`${entry.kind}-${entry._id}`}
              onClick={() => setActive(entry)}
              className="focus-ring group text-left rounded-xl border border-line p-5 transition-colors hover:border-brass/50"
            >
              <div className="mb-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-bg-alt">
                {entry.image ? (
                  <Image
                    src={entry.image}
                    alt={entry.title}
                    width={320}
                    height={240}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : entry.kind === "achievement" ? (
                  <Award size={32} className="text-fg-muted/40" />
                ) : (
                  <BadgeCheck size={32} className="text-fg-muted/40" />
                )}
              </div>
              <p className="eyebrow mb-1">
                {entry.kind === "achievement" ? "Award" : "Certification"}
              </p>
              <h3 className="font-display text-base font-medium text-fg">{entry.title}</h3>
              <p className="mt-1 text-sm text-fg-muted">{entry.subtitle}</p>
              {entry.date && <p className="mt-1 text-xs text-fg-muted/70">{entry.date}</p>}
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-2xl bg-bg border border-line p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="focus-ring absolute right-4 top-4 text-fg-muted hover:text-fg"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="mb-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-bg-alt">
              {active.image ? (
                <Image
                  src={active.image}
                  alt={active.title}
                  width={480}
                  height={360}
                  className="h-full w-full object-contain"
                />
              ) : active.kind === "achievement" ? (
                <Award size={40} className="text-fg-muted/40" />
              ) : (
                <BadgeCheck size={40} className="text-fg-muted/40" />
              )}
            </div>

            <p className="eyebrow mb-1">
              {active.kind === "achievement" ? "Award" : "Certification"}
            </p>
            <h3 className="font-display text-xl font-medium text-fg">{active.title}</h3>
            <p className="mt-1 text-sm text-fg-muted">{active.subtitle}</p>
            {active.date && <p className="mt-1 text-xs text-fg-muted/70">{active.date}</p>}
            {active.description && (
              <p className="mt-3 text-sm text-fg-muted">{active.description}</p>
            )}
            {active.url && (
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-4 inline-flex items-center gap-1.5 text-sm text-brass hover:underline"
              >
                View credential <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
