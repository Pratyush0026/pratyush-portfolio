"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, BadgeCheck, FileText, X, ExternalLink, Maximize2, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { EASE_OUT, Stagger, StaggerItem } from "@/components/ui/reveal";

type EntryKind = "award" | "letter" | "certification";

const KIND_META: Record<EntryKind, { label: string; icon: LucideIcon }> = {
  award: { label: "Award", icon: Award },
  letter: { label: "Letter", icon: FileText },
  certification: { label: "Certification", icon: BadgeCheck },
};

interface GalleryEntry {
  _id: string;
  kind: EntryKind;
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
    kind?: "award" | "letter";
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

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  const entries: GalleryEntry[] = [
    ...achievements.map((a) => ({
      _id: a._id,
      kind: a.kind ?? "award",
      title: a.title,
      subtitle: a.organization,
      date: a.date,
      description: a.description,
      url: a.url,
      image: a.image,
    })),
    ...certifications.map((c) => ({
      _id: c._id,
      kind: "certification" as EntryKind,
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
        <SectionHeading eyebrow="06 — Recognition" title={title} subtitle={subtitle} />

        <Stagger gap={0.08} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <StaggerItem key={`${entry.kind}-${entry._id}`}>
              <button
                onClick={() => setActive(entry)}
                className="focus-ring group h-full w-full text-left rounded-xl border border-line p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-lg hover:shadow-brass/5"
              >
                <div className="mb-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-bg-alt">
                  {entry.image ? (
                    <Image
                      src={entry.image}
                      alt={entry.title}
                      width={480}
                      height={360}
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <KindIcon kind={entry.kind} size={32} />
                  )}
                </div>
                <p className="eyebrow mb-1">{KIND_META[entry.kind].label}</p>
                <h3 className="font-display text-base font-medium text-fg">{entry.title}</h3>
                <p className="mt-1 text-sm text-fg-muted">{entry.subtitle}</p>
                {entry.date && <p className="mt-1 text-xs text-fg-muted/70">{entry.date}</p>}
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            onClick={() => setActive(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-y-auto rounded-2xl border border-line bg-bg p-6"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
            >
              <button
                className="focus-ring absolute right-4 top-4 text-fg-muted hover:text-fg"
                onClick={() => setActive(null)}
                aria-label="Close"
              >
                <X size={18} />
              </button>

              <div className="relative mb-4 flex h-[55vh] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-bg-alt">
                {active.image ? (
                  <Image
                    src={active.image}
                    alt={active.title}
                    fill
                    sizes="(min-width: 768px) 640px, 100vw"
                    className="object-contain"
                  />
                ) : (
                  <KindIcon kind={active.kind} size={40} />
                )}
              </div>

              <p className="eyebrow mb-1">{KIND_META[active.kind].label}</p>
              <h3 className="font-display text-xl font-medium text-fg">{active.title}</h3>
              <p className="mt-1 text-sm text-fg-muted">{active.subtitle}</p>
              {active.date && <p className="mt-1 text-xs text-fg-muted/70">{active.date}</p>}
              {active.description && (
                <p className="mt-3 text-sm text-fg-muted">{active.description}</p>
              )}
              {active.image && (
                <a
                  href={active.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mt-4 mr-5 inline-flex items-center gap-1.5 text-sm text-brass hover:underline"
                >
                  Open full size <Maximize2 size={14} />
                </a>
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function KindIcon({ kind, size }: { kind: EntryKind; size: number }) {
  const Icon = KIND_META[kind].icon;
  return <Icon size={size} className="text-fg-muted/40" />;
}
