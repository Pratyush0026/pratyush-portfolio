import { connectDB, withDbRetry } from "@/lib/db";
import Profile from "@/models/Profile";
import Experience from "@/models/Experience";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Education from "@/models/Education";
import Certification from "@/models/Certification";
import Achievement from "@/models/Achievement";
import SocialLink from "@/models/SocialLink";
import SiteSettings, { type ISiteSection } from "@/models/SiteSettings";
import { serialize } from "@/lib/utils";

import { Hero } from "@/components/sections/hero";
import { ShippedMarquee } from "@/components/sections/shipped-marquee";
import { Metrics } from "@/components/sections/metrics";
import { About } from "@/components/sections/about";
import { Experience as ExperienceSection } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Approach } from "@/components/sections/approach";
import { Skills } from "@/components/sections/skills";
import { Education as EducationSection } from "@/components/sections/education";
import { AchievementsGallery } from "@/components/sections/achievements-gallery";
import { Contact } from "@/components/sections/contact";

export const dynamic = "force-dynamic";

async function getData() {
  await connectDB();

  const [profile, experience, projects, skills, education, certifications, achievements, socialLinks, settings] =
    await Promise.all([
      Profile.findOne().lean(),
      Experience.find().sort({ displayOrder: 1 }).lean(),
      Project.find({ published: true }).sort({ displayOrder: 1 }).lean(),
      Skill.find().sort({ displayOrder: 1 }).lean(),
      Education.find().sort({ displayOrder: 1 }).lean(),
      Certification.find().sort({ displayOrder: 1 }).lean(),
      Achievement.find().sort({ displayOrder: 1 }).lean(),
      SocialLink.find({ enabled: true }).sort({ displayOrder: 1 }).lean(),
      SiteSettings.findOne().lean(),
    ]);

  return serialize({
    profile,
    experience,
    projects,
    skills,
    education,
    certifications,
    achievements,
    socialLinks,
    settings,
  });
}

export default async function HomePage() {
  let data: Awaited<ReturnType<typeof getData>> | null = null;
  try {
    data = await withDbRetry(getData);
  } catch (err) {
    console.error("[home] failed to load portfolio data:", err);
    data = null;
  }

  if (!data || !data.profile) {
    return (
      <div className="container-content flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="eyebrow mb-3">Setup needed</p>
        <h1 className="font-display text-3xl font-medium">No profile data yet</h1>
        <p className="mt-3 max-w-md text-fg-muted">
          Set your <code>DATABASE_URL</code> in <code>.env.local</code> and run{" "}
          <code>npm run seed</code> to populate your portfolio content, then reload this page.
        </p>
      </div>
    );
  }

  const { profile, experience, projects, skills, education, certifications, achievements, socialLinks, settings: rawSettings } =
    data;
  const settings = rawSettings as unknown as { sections?: ISiteSection[] } | null;

  const sectionMap = new Map<string, ISiteSection>(
    (settings?.sections ?? []).map((s) => [s.key, s])
  );
  const isEnabled = (key: string) => sectionMap.get(key)?.enabled ?? true;
  const sectionTitle = (key: string, fallback: string) => sectionMap.get(key)?.title || fallback;
  const sectionSubtitle = (key: string) => sectionMap.get(key)?.subtitle;

  const p = profile as unknown as {
    name: string;
    profileImage?: string;
    headline: string;
    positioningStatement: string;
    availability: string;
    availabilityMessage: string;
    resumeUrl?: string;
    bio: string;
    journey: string;
    currentFocus: string;
    philosophy: string;
    location: string;
    email: string;
    metrics: { label: string; value: string }[];
  };

  const jobs = experience as unknown as { role: string; company: string; current: boolean }[];
  const currentJob = jobs.find((job) => job.current);
  const currentRole = currentJob ? `${currentJob.role}, ${currentJob.company}` : undefined;

  const building = (projects as unknown as { title: string; slug: string; status: string }[]).find(
    (project) => project.status === "in-progress"
  );
  const nowBuilding = building ? { title: building.title, slug: building.slug } : undefined;

  return (
    <>
      {isEnabled("hero") && (
        <Hero
          profile={p}
          currentRole={currentRole}
          nowBuilding={nowBuilding}
          socialLinks={socialLinks as never}
        />
      )}
      {isEnabled("shipped") && <ShippedMarquee />}
      {isEnabled("metrics") && <Metrics metrics={p.metrics} />}
      {isEnabled("about") && <About profile={p} title={sectionTitle("about", "About")} />}
      {isEnabled("projects") && (
        <Projects
          projects={projects as never}
          title={sectionTitle("projects", "Selected work.")}
          subtitle={sectionSubtitle("projects")}
        />
      )}
      {isEnabled("approach") && (
        <Approach
          title={sectionTitle("approach", "Models propose. Code decides.")}
          subtitle={sectionSubtitle("approach")}
        />
      )}
      {isEnabled("experience") && (
        <ExperienceSection
          items={experience as never}
          title={sectionTitle("experience", "Experience")}
          subtitle={sectionSubtitle("experience")}
        />
      )}
      {isEnabled("skills") && (
        <Skills
          items={skills as never}
          title={sectionTitle("skills", "Skills")}
          subtitle={sectionSubtitle("skills")}
        />
      )}
      {isEnabled("achievements") && (
        <AchievementsGallery
          achievements={achievements as never}
          certifications={certifications as never}
          title={sectionTitle("achievements", "Achievements & Certifications")}
          subtitle={sectionSubtitle("achievements")}
        />
      )}
      {isEnabled("education") && (
        <EducationSection items={education as never} title={sectionTitle("education", "Education")} />
      )}
      {isEnabled("contact") && (
        <Contact
          title={sectionTitle("contact", "Let's build something great.")}
          subtitle={sectionSubtitle("contact")}
          email={p.email}
        />
      )}
    </>
  );
}
