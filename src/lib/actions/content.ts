"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Experience from "@/models/Experience";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Education from "@/models/Education";
import {
  experienceSchema,
  projectSchema,
  skillSchema,
  educationSchema,
} from "@/lib/validations";
import { slugify } from "@/lib/utils";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");
}

function linesToArray(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function csvToArray(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

// ---------- Experience ----------
export async function upsertExperience(id: string | null, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const parsed = experienceSchema.parse({
    company: formData.get("company"),
    role: formData.get("role"),
    location: formData.get("location") || undefined,
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate") || undefined,
    current: formData.get("current") === "on",
    description: formData.get("description") || undefined,
    achievements: linesToArray(formData.get("achievements")),
    technologies: csvToArray(formData.get("technologies")),
    logo: formData.get("logo") || undefined,
    url: formData.get("url") || undefined,
    displayOrder: formData.get("displayOrder") || 0,
    featured: formData.get("featured") === "on",
  });

  if (id) {
    await Experience.findByIdAndUpdate(id, parsed);
  } else {
    await Experience.create(parsed);
  }

  revalidatePath("/");
  revalidatePath("/admin/experience");
  redirect("/admin/experience");
}

export async function deleteExperience(id: string) {
  await requireAdmin();
  await connectDB();
  await Experience.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/admin/experience");
}

// ---------- Project ----------
export async function upsertProject(id: string | null, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const title = String(formData.get("title") ?? "");
  const slugInput = String(formData.get("slug") ?? "");

  const parsed = projectSchema.parse({
    title,
    slug: slugify(slugInput || title),
    shortDescription: formData.get("shortDescription"),
    description: formData.get("description") || undefined,
    problem: formData.get("problem") || undefined,
    solution: formData.get("solution") || undefined,
    challenges: formData.get("challenges") || undefined,
    results: formData.get("results") || undefined,
    learnings: formData.get("learnings") || undefined,
    technologies: csvToArray(formData.get("technologies")),
    category: formData.get("category") || "Full Stack",
    githubUrl: formData.get("githubUrl") || undefined,
    liveUrl: formData.get("liveUrl") || undefined,
    coverImage: formData.get("coverImage") || undefined,
    gallery: csvToArray(formData.get("gallery")),
    videoUrl: formData.get("videoUrl") || undefined,
    role: formData.get("role") || undefined,
    teamSize: formData.get("teamSize") || undefined,
    date: formData.get("date") || undefined,
    status: formData.get("status") || "completed",
    featured: formData.get("featured") === "on",
    displayOrder: formData.get("displayOrder") || 0,
    published: formData.get("published") === "on",
  });

  if (id) {
    await Project.findByIdAndUpdate(id, parsed);
  } else {
    await Project.create(parsed);
  }

  revalidatePath("/");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await connectDB();
  await Project.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/admin/projects");
}

// ---------- Skill ----------
export async function upsertSkill(id: string | null, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const parsed = skillSchema.parse({
    name: formData.get("name"),
    category: formData.get("category"),
    icon: formData.get("icon") || undefined,
    yearsOfExperience: formData.get("yearsOfExperience") || undefined,
    featured: formData.get("featured") === "on",
    displayOrder: formData.get("displayOrder") || 0,
  });

  if (id) {
    await Skill.findByIdAndUpdate(id, parsed);
  } else {
    await Skill.create(parsed);
  }

  revalidatePath("/");
  revalidatePath("/admin/skills");
  redirect("/admin/skills");
}

export async function deleteSkill(id: string) {
  await requireAdmin();
  await connectDB();
  await Skill.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/admin/skills");
}

// ---------- Education ----------
export async function upsertEducation(id: string | null, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const parsed = educationSchema.parse({
    institution: formData.get("institution"),
    degree: formData.get("degree"),
    field: formData.get("field") || undefined,
    location: formData.get("location") || undefined,
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate") || undefined,
    grade: formData.get("grade") || undefined,
    description: formData.get("description") || undefined,
    displayOrder: formData.get("displayOrder") || 0,
  });

  if (id) {
    await Education.findByIdAndUpdate(id, parsed);
  } else {
    await Education.create(parsed);
  }

  revalidatePath("/");
  revalidatePath("/admin/education");
  redirect("/admin/education");
}

export async function deleteEducation(id: string) {
  await requireAdmin();
  await connectDB();
  await Education.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/admin/education");
}
