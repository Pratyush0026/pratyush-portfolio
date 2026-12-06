import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(1),
  headline: z.string().min(1),
  positioningStatement: z.string().optional().default(""),
  bio: z.string().optional().default(""),
  journey: z.string().optional().default(""),
  currentFocus: z.string().optional().default(""),
  philosophy: z.string().optional().default(""),
  location: z.string().optional().default(""),
  email: z.string().email(),
  phone: z.string().optional(),
  profileImage: z.string().optional(),
  resumeUrl: z.string().optional(),
  availability: z.enum(["open", "selective", "closed"]).default("open"),
  availabilityMessage: z.string().optional().default("Available for opportunities"),
  yearsOfExperience: z.coerce.number().optional(),
  metrics: z
    .array(z.object({ label: z.string().min(1), value: z.string().min(1) }))
    .default([]),
});

export const experienceSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  location: z.string().optional(),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  current: z.coerce.boolean().default(false),
  description: z.string().optional(),
  achievements: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  logo: z.string().optional(),
  url: z.string().optional(),
  displayOrder: z.coerce.number().default(0),
  featured: z.coerce.boolean().default(false),
});

export const projectSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  shortDescription: z.string().min(1),
  description: z.string().optional(),
  problem: z.string().optional(),
  solution: z.string().optional(),
  challenges: z.string().optional(),
  results: z.string().optional(),
  learnings: z.string().optional(),
  technologies: z.array(z.string()).default([]),
  category: z.string().default("Full Stack"),
  githubUrl: z.string().optional(),
  liveUrl: z.string().optional(),
  coverImage: z.string().optional(),
  gallery: z.array(z.string()).default([]),
  videoUrl: z.string().optional(),
  role: z.string().optional(),
  teamSize: z.string().optional(),
  date: z.string().optional(),
  status: z.enum(["completed", "in-progress", "archived"]).default("completed"),
  featured: z.coerce.boolean().default(false),
  displayOrder: z.coerce.number().default(0),
  published: z.coerce.boolean().default(true),
});

export const skillSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  icon: z.string().optional(),
  yearsOfExperience: z.coerce.number().optional(),
  featured: z.coerce.boolean().default(false),
  displayOrder: z.coerce.number().default(0),
});

export const educationSchema = z.object({
  institution: z.string().min(1),
  degree: z.string().min(1),
  field: z.string().optional(),
  location: z.string().optional(),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  grade: z.string().optional(),
  description: z.string().optional(),
  displayOrder: z.coerce.number().default(0),
});

export const certificationSchema = z.object({
  name: z.string().min(1),
  issuer: z.string().min(1),
  date: z.string().optional(),
  credentialUrl: z.string().optional(),
  credentialId: z.string().optional(),
  image: z.string().optional(),
  displayOrder: z.coerce.number().default(0),
});

export const achievementSchema = z.object({
  kind: z.enum(["award", "letter"]).default("award"),
  title: z.string().min(1),
  organization: z.string().min(1),
  date: z.string().optional(),
  description: z.string().optional(),
  url: z.string().optional(),
  image: z.string().optional(),
  displayOrder: z.coerce.number().default(0),
});

export const socialLinkSchema = z.object({
  platform: z.string().min(1),
  label: z.string().min(1),
  url: z.string().optional().default(""),
  icon: z.string().optional(),
  displayOrder: z.coerce.number().default(0),
  enabled: z.coerce.boolean().default(true),
});

export const testimonialSchema = z.object({
  name: z.string().min(1),
  role: z.string().optional(),
  company: z.string().optional(),
  quote: z.string().min(1),
  avatar: z.string().optional(),
  url: z.string().optional(),
  displayOrder: z.coerce.number().default(0),
  published: z.coerce.boolean().default(true),
});

export const siteSettingsSchema = z.object({
  siteTitle: z.string().min(1),
  siteDescription: z.string().optional().default(""),
  accentColor: z.string().default("#C9972F"),
  defaultTheme: z.enum(["light", "dark", "system"]).default("system"),
  contactEmail: z.string().email(),
  favicon: z.string().optional(),
  ogImage: z.string().optional(),
  sections: z
    .array(
      z.object({
        key: z.string(),
        title: z.string(),
        subtitle: z.string().optional(),
        enabled: z.coerce.boolean().default(true),
        displayOrder: z.coerce.number().default(0),
      })
    )
    .default([]),
});

export const contactMessageSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().optional(),
  message: z.string().min(10, "Message should be at least 10 characters"),
});
