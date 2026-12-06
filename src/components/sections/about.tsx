import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

interface AboutProps {
  profile: {
    name: string;
    profileImage?: string;
    bio: string;
    journey: string;
    currentFocus: string;
    philosophy: string;
    location: string;
  } | null;
  title: string;
}

export function About({ profile, title }: AboutProps) {
  if (!profile) return null;

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-content grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading eyebrow="01 — About" title={title} />

          {profile.profileImage && (
            <figure className="group relative mt-10 max-w-xs">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-brass/50 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-bg-alt">
                <Image
                  src={profile.profileImage}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="object-cover grayscale-[30%] transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
                <figcaption className="absolute inset-x-3 bottom-3 rounded-lg border border-white/10 bg-black/55 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
                  {profile.location ? `${profile.location} · ` : ""}runs on black coffee
                </figcaption>
              </div>
            </figure>
          )}
        </Reveal>

        <Reveal className="space-y-8">
          <p className="text-lg leading-relaxed text-fg sm:text-xl">{profile.bio}</p>

          {profile.journey && (
            <div>
              <p className="eyebrow mb-2">Journey</p>
              <p className="leading-relaxed text-fg-muted">{profile.journey}</p>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            {profile.currentFocus && (
              <div className="rounded-xl border border-line p-5">
                <p className="eyebrow mb-2">Current focus</p>
                <p className="text-sm leading-relaxed text-fg-muted">{profile.currentFocus}</p>
              </div>
            )}
            {profile.philosophy && (
              <div className="rounded-xl border border-line p-5">
                <p className="eyebrow mb-2">How I work</p>
                <p className="text-sm leading-relaxed text-fg-muted">{profile.philosophy}</p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
