/**
 * Applies the copy in content.ts to an existing database without wiping it.
 * Contact details, education, certifications and the admin login are left
 * alone. Skills and achievements are replaced as a whole.
 *
 * Run with: npm run content:update
 */
import dns from "dns";
if (typeof dns.setDefaultResultOrder === "function") {
  dns.setDefaultResultOrder("ipv4first");
}
import "dotenv/config";
import { connectDB, withDbRetry } from "../src/lib/db";
import Profile from "../src/models/Profile";
import Experience from "../src/models/Experience";
import Project from "../src/models/Project";
import Skill from "../src/models/Skill";
import Achievement from "../src/models/Achievement";
import SocialLink from "../src/models/SocialLink";
import SiteSettings, { type ISiteSection } from "../src/models/SiteSettings";
import * as content from "./content";

async function updateContent() {
  await connectDB();

  const profileResult = await Profile.updateOne({}, { $set: content.profile });
  if (profileResult.matchedCount === 0) {
    throw new Error("No profile found. Run `npm run seed` on a fresh database first.");
  }
  console.log("Profile updated.");

  const settings = await SiteSettings.findOne();
  if (settings) {
    const enabledByKey = new Map(settings.sections.map((s: ISiteSection) => [s.key, s.enabled]));
    settings.siteTitle = content.site.siteTitle;
    settings.siteDescription = content.site.siteDescription;
    settings.set(
      "sections",
      content.site.sections.map((section, i) => ({
        key: section.key,
        title: section.title,
        subtitle: section.subtitle,
        enabled: enabledByKey.get(section.key) ?? section.enabled ?? true,
        displayOrder: i,
      }))
    );
    await settings.save();
    console.log("Site title, description and section headings updated.");
  }

  for (const [i, job] of content.experience.entries()) {
    await Experience.updateOne(
      { company: job.company },
      { $set: { ...job, displayOrder: i } },
      { upsert: true }
    );
  }
  console.log(`${content.experience.length} experience entries updated.`);

  for (const [i, project] of content.projects.entries()) {
    await Project.updateOne(
      { slug: project.slug },
      { $set: { ...project, displayOrder: i } },
      { upsert: true }
    );
  }
  console.log(`${content.projects.length} projects updated.`);

  await Skill.deleteMany({});
  const skills = content.skillDocuments();
  await Skill.insertMany(skills);
  console.log(`${skills.length} skills written.`);

  await Achievement.deleteMany({});
  await Achievement.insertMany(
    content.achievements.map((item, i) => ({ ...item, url: "", displayOrder: i }))
  );
  console.log(`${content.achievements.length} awards and letters written.`);

  for (const link of content.socialLinks) {
    await SocialLink.updateOne(
      { platform: link.platform },
      { $set: { url: link.url, enabled: true } }
    );
  }
  console.log("GitHub and LinkedIn links enabled.");

  process.exit(0);
}

withDbRetry(updateContent).catch((err) => {
  console.error(err);
  process.exit(1);
});
