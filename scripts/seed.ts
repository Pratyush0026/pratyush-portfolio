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
    name: "Pratyush Narayan",
    headline: "Building fast, secure full-stack products with the MERN stack and Next.js.",
    positioningStatement:
      "Software Developer focused on enterprise web portals, secure API integrations, and high-performance interfaces — currently building at Quess Corp.",
    bio: "I'm a full-stack developer working across the MERN stack and Next.js, building enterprise portals, client products, and internal tools that need to hold up under real traffic and real security requirements.",
    journey:
      "I started as a MERN Stack Developer Intern at MyCTO Innovations, working end-to-end across client projects. From there I moved into frontend-focused work at Stanza Logistics rebuilding a logistics tracking portal, then into Appversal as a Full Stack Developer Intern building production frontend systems in React, Next.js, and TypeScript. Since July 2025 I've been a Software Developer at Quess Corp, building enterprise portals and encrypted API integrations in Next.js.",
    currentFocus:
      "Enterprise portal development, secure API integration (encryption/decryption compliance), and polished, animated, fully responsive front ends built with Next.js and Tailwind CSS.",
    philosophy:
      "Ship maintainable, scalable code — and sweat the details that make an interface feel fast and trustworthy.",
    location: "Noida, India",
    email: "pratyushnarayan17@gmail.com",
    phone: "8595903711",
    profileImage: "",
    resumeUrl: "",
    availability: "open",
    availabilityMessage: "Available for opportunities",
    yearsOfExperience: 3,
    metrics: [
      { label: "Years of Experience", value: "3+" },
      { label: "Companies", value: "4" },
      { label: "Certifications", value: "3" },
      { label: "Awards", value: "3" },
    ],
  });
  console.log("Profile seeded.");

  // --- Experience ---
  await Experience.deleteMany({});
  await Experience.insertMany([
    {
      company: "Quess Corp",
      role: "Software Developer",
      location: "Noida, India",
      startDate: "Jul 2025",
      endDate: undefined,
      current: true,
      description:
        "Building enterprise web portals and secure, encrypted API integrations on the MERN stack and Next.js.",
      achievements: [
        "Developed multiple enterprise portals using the MERN stack (MongoDB, Express.js, React.js, Node.js) with Tailwind CSS.",
        "Created landing pages with modern animations and full mobile responsiveness.",
        "Integrated APIs with advanced encryption/decryption, primarily in Next.js projects, ensuring security compliance.",
        "Collaborated with cross-functional teams to deliver scalable, maintainable codebases for high-traffic applications.",
        "Received the Performance Excellence Award twice and the Innovation and Process Improvement Award once.",
      ],
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "Next.js", "Tailwind CSS"],
      logo: "",
      url: "",
      displayOrder: 0,
      featured: true,
    },
    {
      company: "Appversal",
      role: "Full Stack Developer Intern",
      location: "Noida, Sector 126",
      startDate: "Nov 2024",
      endDate: "Jul 2025",
      current: false,
      description:
        "Built production-ready frontend systems and reusable UI components for client products.",
      achievements: [
        "Developed scalable, production-ready frontend systems using React.js, Next.js, and TypeScript with 99.9% uptime.",
        "Built reusable SDK-like UI components and integrated secure RESTful APIs, improving maintainability by 40%.",
        "Enhanced responsive dashboards with dynamic data visualization using Redux and optimized state management.",
      ],
      technologies: ["React.js", "Next.js", "TypeScript", "Redux", "REST APIs"],
      logo: "",
      url: "",
      displayOrder: 1,
      featured: true,
    },
    {
      company: "Stanza Logistics",
      role: "Frontend Developer Intern",
      location: "Mayur Vihar, Delhi",
      startDate: "Aug 2024",
      endDate: "Oct 2024",
      current: false,
      description: "Led a full website redesign and real-time logistics tracking UI.",
      achievements: [
        "Spearheaded a complete website redesign ensuring cross-device responsiveness and modern JavaScript frameworks.",
        "Built custom UI elements for real-time logistics tracking with WebSocket integration.",
        "Optimized performance and maintained the logistics dashboard portal, reducing page load time by 35%.",
      ],
      technologies: ["JavaScript", "WebSockets", "Responsive Design"],
      logo: "",
      url: "",
      displayOrder: 2,
      featured: false,
    },
    {
      company: "MyCTO Innovations",
      role: "MERN Stack Developer Intern",
      location: "Ghaziabad, UP",
      startDate: "May 2023",
      endDate: "Aug 2024",
      current: false,
      description: "End-to-end development across multiple client projects on the MERN stack.",
      achievements: [
        "Led end-to-end development on multiple client projects using the MERN stack, React, Tailwind CSS, and Firebase.",
        "Collaborated with cross-functional teams and backend developers ensuring seamless API integration and deployment.",
        "Contributed to agile development cycles, code reviews, and performance optimization across diverse web applications.",
      ],
      technologies: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS", "Firebase"],
      logo: "",
      url: "",
      displayOrder: 3,
      featured: false,
    },
  ]);
  console.log("Experience seeded.");

  // --- Projects ---
  await Project.deleteMany({});
  await Project.insertMany([
    {
      title: "EaseLearn",
      slug: "easelearn",
      shortDescription: "Online learning platform with course management and secure payments.",
      description:
        "A comprehensive e-learning platform enabling course management, progress tracking, and secure payment integration, built on the MERN stack.",
      problem:
        "Learners and instructors needed a single platform to manage course content, track progress, and handle payments securely.",
      solution:
        "Built an e-learning platform with JWT authentication, role-based access control, and a MongoDB data layer with optimized queries, paired with a responsive Tailwind CSS + Redux front end.",
      challenges: "",
      results: "",
      learnings: "",
      technologies: ["MongoDB", "Express.js", "React", "Node.js", "Redux", "Tailwind CSS", "JWT"],
      category: "Full Stack",
      githubUrl: "",
      liveUrl: "",
      coverImage: "",
      gallery: [],
      videoUrl: "",
      role: "Developer",
      teamSize: "",
      date: "Aug 2024 – Sep 2024",
      status: "completed",
      featured: true,
      displayOrder: 0,
      published: true,
    },
  ]);
  console.log("Projects seeded.");

  // --- Skills ---
  await Skill.deleteMany({});
  const skillGroups: Record<string, string[]> = {
    Languages: ["JavaScript (ES6+)", "TypeScript", "C/C++", "Python", "SQL"],
    Frontend: [
      "React.js",
      "Next.js",
      "Angular",
      "Vue.js",
      "Redux Toolkit",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Responsive Design",
    ],
    Backend: ["Node.js", "Express.js", "RESTful APIs", "Firebase", "JWT Authentication"],
    Database: ["MongoDB", "MySQL", "PostgreSQL", "Database Design", "Query Optimization"],
    "Tools & Cloud": ["Git", "GitHub", "Postman", "AWS (Cloud Practitioner)", "Vercel", "Netlify"],
  };
  let order = 0;
  const skillDocs = [];
  for (const [category, names] of Object.entries(skillGroups)) {
    for (const name of names) {
      skillDocs.push({
        name,
        category,
        featured: ["React.js", "Next.js", "Node.js", "MongoDB", "TypeScript"].includes(name),
        displayOrder: order++,
      });
    }
  }
  await Skill.insertMany(skillDocs);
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
  await Achievement.insertMany([
    {
      title: "Performance Excellence Award",
      organization: "Quess Corp",
      date: "",
      description:
        "Awarded during the Software Developer tenure at Quess Corp. Received twice — exact award dates to be confirmed and added.",
      url: "",
      image: "",
      displayOrder: 0,
    },
    {
      title: "Performance Excellence Award (2nd)",
      organization: "Quess Corp",
      date: "",
      description: "Second Performance Excellence Award received at Quess Corp.",
      url: "",
      image: "",
      displayOrder: 1,
    },
    {
      title: "Innovation and Process Improvement Award",
      organization: "Quess Corp",
      date: "",
      description:
        "Awarded for contributions to innovation and process improvement during the Software Developer role at Quess Corp.",
      url: "",
      image: "",
      displayOrder: 2,
    },
  ]);
  console.log("Achievements seeded — add exact dates and certificate images from /admin/achievements.");

  // --- Social links (URLs intentionally blank — resume only showed icons, not hrefs) ---
  await SocialLink.deleteMany({});
  await SocialLink.insertMany([
    { platform: "email", label: "Email", url: "mailto:pratyushnarayan17@gmail.com", icon: "mail", displayOrder: 0, enabled: true },
    { platform: "github", label: "GitHub", url: "", icon: "github", displayOrder: 1, enabled: false },
    { platform: "linkedin", label: "LinkedIn", url: "", icon: "linkedin", displayOrder: 2, enabled: false },
    { platform: "leetcode", label: "LeetCode", url: "", icon: "code", displayOrder: 3, enabled: false },
    { platform: "gfg", label: "GeeksforGeeks", url: "", icon: "code-2", displayOrder: 4, enabled: false },
  ]);
  console.log("Social links seeded (disabled until you add real URLs in /admin/settings).");

  // --- Site settings ---
  await SiteSettings.deleteMany({});
  await SiteSettings.create({
    siteTitle: "Pratyush Narayan — Software Developer",
    siteDescription:
      "Full-stack developer building enterprise portals and secure products with the MERN stack and Next.js.",
    accentColor: "#C9972F",
    defaultTheme: "system",
    contactEmail: "pratyushnarayan17@gmail.com",
    favicon: "",
    ogImage: "",
    sections: [
      { key: "hero", title: "Hero", subtitle: "", enabled: true, displayOrder: 0 },
      { key: "metrics", title: "Metrics", subtitle: "", enabled: true, displayOrder: 1 },
      { key: "about", title: "About", subtitle: "", enabled: true, displayOrder: 2 },
      { key: "experience", title: "Experience", subtitle: "Where I've built things.", enabled: true, displayOrder: 3 },
      { key: "projects", title: "Projects", subtitle: "Selected work.", enabled: true, displayOrder: 4 },
      { key: "skills", title: "Skills", subtitle: "The stack I build with.", enabled: true, displayOrder: 5 },
      { key: "education", title: "Education", subtitle: "", enabled: true, displayOrder: 6 },
      { key: "achievements", title: "Achievements & Certifications", subtitle: "", enabled: true, displayOrder: 7 },
      { key: "testimonials", title: "What people say", subtitle: "", enabled: false, displayOrder: 8 },
      { key: "contact", title: "Let's build something great.", subtitle: "", enabled: true, displayOrder: 9 },
    ],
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
