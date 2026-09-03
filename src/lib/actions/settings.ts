"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Profile from "@/models/Profile";
import SiteSettings from "@/models/SiteSettings";
import ContactMessage from "@/models/ContactMessage";
import { profileSchema, siteSettingsSchema } from "@/lib/validations";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");
}

function csvToArray(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

// ---------- Profile ----------
export async function updateProfile(formData: FormData) {
  await requireAdmin();
  await connectDB();

  const metricLabels = csvToArray(formData.get("metricLabels"));
  const metricValues = csvToArray(formData.get("metricValues"));
  const metrics = metricLabels.map((label, i) => ({ label, value: metricValues[i] ?? "" }));

  const parsed = profileSchema.parse({
    name: formData.get("name"),
    headline: formData.get("headline"),
    positioningStatement: formData.get("positioningStatement") || "",
    bio: formData.get("bio") || "",
    journey: formData.get("journey") || "",
    currentFocus: formData.get("currentFocus") || "",
    philosophy: formData.get("philosophy") || "",
    location: formData.get("location") || "",
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    profileImage: formData.get("profileImage") || undefined,
    resumeUrl: formData.get("resumeUrl") || undefined,
    availability: formData.get("availability") || "open",
    availabilityMessage: formData.get("availabilityMessage") || "Available for opportunities",
    yearsOfExperience: formData.get("yearsOfExperience") || undefined,
    metrics,
  });

  const existing = await Profile.findOne();
  if (existing) await Profile.findByIdAndUpdate(existing._id, parsed);
  else await Profile.create(parsed);

  revalidatePath("/");
  revalidatePath("/admin/profile");
  redirect("/admin/profile");
}

// ---------- Site Settings ----------
export async function updateSiteSettings(formData: FormData) {
  await requireAdmin();
  await connectDB();

  const keys = formData.getAll("section_key") as string[];
  const titles = formData.getAll("section_title") as string[];
  const subtitles = formData.getAll("section_subtitle") as string[];
  const enabledKeys = new Set(formData.getAll("section_enabled") as string[]);
  const orders = formData.getAll("section_order") as string[];

  const sections = keys.map((key, i) => ({
    key,
    title: titles[i] ?? "",
    subtitle: subtitles[i] ?? "",
    enabled: enabledKeys.has(key),
    displayOrder: Number(orders[i] ?? i),
  }));

  const parsed = siteSettingsSchema.parse({
    siteTitle: formData.get("siteTitle"),
    siteDescription: formData.get("siteDescription") || "",
    accentColor: formData.get("accentColor") || "#C9972F",
    defaultTheme: formData.get("defaultTheme") || "system",
    contactEmail: formData.get("contactEmail"),
    favicon: formData.get("favicon") || undefined,
    ogImage: formData.get("ogImage") || undefined,
    sections,
  });

  const existing = await SiteSettings.findOne();
  if (existing) await SiteSettings.findByIdAndUpdate(existing._id, parsed);
  else await SiteSettings.create(parsed);

  revalidatePath("/");
  revalidatePath("/admin/settings");
  redirect("/admin/settings");
}

// ---------- Contact Messages ----------
export async function markMessageRead(id: string) {
  await requireAdmin();
  await connectDB();
  await ContactMessage.findByIdAndUpdate(id, { read: true });
  revalidatePath("/admin/messages");
}

export async function deleteMessage(id: string) {
  await requireAdmin();
  await connectDB();
  await ContactMessage.findByIdAndDelete(id);
  revalidatePath("/admin/messages");
}
