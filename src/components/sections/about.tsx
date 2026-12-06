import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { AboutPortrait } from "@/components/sections/about-portrait";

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
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading eyebrow="01 — About" title={title} />

          {profile.profileImage && (
            <AboutPortrait src={profile.profileImage} name={profile.name} location={profile.location} />
          )}
        </div>

        <Stagger gap={0.12} delay={0.15} className="space-y-8">
          <StaggerItem>
            <p className="text-lg leading-relaxed text-fg sm:text-xl">{profile.bio}</p>
          </StaggerItem>

          {profile.journey && (
            <StaggerItem>
              <p className="eyebrow mb-2">Journey</p>
              <p className="leading-relaxed text-fg-muted">{profile.journey}</p>
            </StaggerItem>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            {profile.currentFocus && (
              <StaggerItem className="rounded-xl border border-line p-5 transition-colors duration-300 hover:border-brass/50">
                <p className="eyebrow mb-2">Current focus</p>
                <p className="text-sm leading-relaxed text-fg-muted">{profile.currentFocus}</p>
              </StaggerItem>
            )}
            {profile.philosophy && (
              <StaggerItem className="rounded-xl border border-line p-5 transition-colors duration-300 hover:border-brass/50">
                <p className="eyebrow mb-2">How I work</p>
                <p className="text-sm leading-relaxed text-fg-muted">{profile.philosophy}</p>
              </StaggerItem>
            )}
          </div>
        </Stagger>
      </div>
    </section>
  );
}
