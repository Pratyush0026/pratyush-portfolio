/**
 * Seeds the database with content extracted directly from the resume
 * (pratyush_dev_new.pdf) plus the achievement details supplied manually.
 * No employer, project, metric, or credential here is invented — fields
 * the resume didn't specify (social URLs, exact award dates, images) are
 * left empty/null so they show up in the admin as "needs review" instead
 * of silently containing made-up data.
 *
 * Run with: npm run seed
 */
import dns from "dns";
if (typeof dns.setDefaultResultOrder === "function") {
  dns.setDefaultResultOrder("ipv4first");
}
import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDB, withDbRetry } from "../src/lib/db";
import AdminUser from "../src/models/AdminUser";
import Profile from "../src/models/Profile";
import Experience from "../src/models/Experience";
import Project from "../src/models/Project";
import Skill from "../src/models/Skill";
import Education from "../src/models/Education";
import Certification from "../src/models/Certification";
import Achievement from "../src/models/Achievement";
import SocialLink from "../src/models/SocialLink";
import SiteSettings from "../src/models/SiteSettings";
import * as content from "./content";

async function seed() {
  await connectDB();
  console.log("Connected. Seeding...");

  // --- Admin user ---
  const adminEmail = (process.env.ADMIN_EMAIL ?? "pratyushnarayan17@gmail.com").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD ?? "changeme123";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await AdminUser.findOneAndUpdate(
    { email: adminEmail },
    { email: adminEmail, passwordHash, name: "Pratyush Narayan" },
    { upsert: true, new: true }
  );
  console.log(`Admin user ready: ${adminEmail} (password from ADMIN_PASSWORD env var)`);

  // --- Profile ---
  await Profile.deleteMany({});
  await Profile.create({
    ...content.profile,
    name: "Pratyush Narayan",
    location: "Noida, India",
    email: "pratyushnarayan17@gmail.com",
    phone: "8595903711",
    availability: "open",
    yearsOfExperience: 3,
  });
  console.log("Profile seeded.");

  // --- Experience ---
  await Experience.deleteMany({});
  await Experience.insertMany(
    content.experience.map((job, i) => ({ ...job, logo: "", url: "", displayOrder: i }))
  );
  console.log("Experience seeded.");

  // --- Projects ---
  await Project.deleteMany({});
  await Project.insertMany(
    content.projects.map((project, i) => ({
      githubUrl: "",
      liveUrl: "",
      coverImage: "",
      gallery: [],
      videoUrl: "",
      ...project,
      displayOrder: i,
    }))
  );
  console.log("Projects seeded.");

  // --- Skills ---
  await Skill.deleteMany({});
  await Skill.insertMany(content.skillDocuments());
  console.log("Skills seeded.");

  // --- Education ---
  await Education.deleteMany({});
  await Education.insertMany([
    {
      institution: "ABES Engineering College",
      degree: "B.Tech",
      field: "Computer Science Engineering",
      location: "Ghaziabad, UP",
      startDate: "2021",
      endDate: "2025",
      grade: "8.0 CGPA",
      description: "",
      displayOrder: 0,
    },
    {
      institution: "Ryan International School",
      degree: "Grade XII",
      field: "",
      location: "Greater Noida",
      startDate: "2021",
      endDate: "2021",
      grade: "94%",
      description: "",
      displayOrder: 1,
    },
    {
      institution: "Ryan International School",
      degree: "Grade X",
      field: "",
      location: "Greater Noida",
      startDate: "2019",
      endDate: "2019",
      grade: "92.4%",
      description: "",
      displayOrder: 2,
    },
  ]);
  console.log("Education seeded.");

  // --- Certifications ---
  await Certification.deleteMany({});
  await Certification.insertMany([
    {
      name: "AWS Cloud Practitioner and Cloud Foundations",
      issuer: "AWS Academy",
      date: "",
      credentialUrl: "",
      credentialId: "",
      image: "",
      displayOrder: 0,
    },
    {
      name: "Data Structure and Algorithm Master Course",
      issuer: "CodeHelp",
      date: "",
      credentialUrl: "",
      credentialId: "",
      image: "",
      displayOrder: 1,
    },
    {
      name: "Python Essentials",
      issuer: "Cisco Networking Academy",
      date: "",
      credentialUrl: "",
      credentialId: "",
      image: "",
      displayOrder: 2,
    },
  ]);
  console.log("Certifications seeded.");

  // --- Achievements (from Quess Corp, provided directly by Pratyush) ---
  await Achievement.deleteMany({});
  await Achievement.insertMany(
    content.achievements.map((item, i) => ({ ...item, url: "", displayOrder: i }))
  );
  console.log("Awards and letters seeded.");

  // --- Social links (URLs intentionally blank — resume only showed icons, not hrefs) ---
  await SocialLink.deleteMany({});
  await SocialLink.insertMany([
    { platform: "email", label: "Email", url: "mailto:pratyushnarayan17@gmail.com", icon: "mail", displayOrder: 0, enabled: true },
    { platform: "github", label: "GitHub", url: "https://github.com/Pratyush0026", icon: "github", displayOrder: 1, enabled: true },
    { platform: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/pratyush-narayan-1bb2bb227", icon: "linkedin", displayOrder: 2, enabled: true },
    { platform: "leetcode", label: "LeetCode", url: "", icon: "code", displayOrder: 3, enabled: false },
    { platform: "gfg", label: "GeeksforGeeks", url: "", icon: "code-2", displayOrder: 4, enabled: false },
  ]);
  console.log("Social links seeded (disabled until you add real URLs in /admin/settings).");

  // --- Site settings ---
  await SiteSettings.deleteMany({});
  await SiteSettings.create({
    siteTitle: content.site.siteTitle,
    siteDescription: content.site.siteDescription,
    accentColor: "#C9972F",
    defaultTheme: "system",
    contactEmail: "pratyushnarayan17@gmail.com",
    favicon: "",
    ogImage: "",
    sections: content.site.sections.map((section, i) => ({
      ...section,
      enabled: section.enabled ?? true,
      displayOrder: i,
    })),
  });
  console.log("Site settings seeded.");

  console.log("\nDone. Log into /admin with:");
  console.log(`  email:    ${adminEmail}`);
  console.log(`  password: ${adminPassword}`);
  process.exit(0);
}

withDbRetry(seed).catch((err) => {
  console.error(err);
  process.exit(1);
});
