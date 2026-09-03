import { SectionHeading } from "@/components/ui/section-heading";

interface AboutProps {
  profile: {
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
        <SectionHeading eyebrow="01 — About" title={title} />

        <div className="space-y-8">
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
        </div>
      </div>
    </section>
  );
}
