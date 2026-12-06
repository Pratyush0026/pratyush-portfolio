"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Certification from "@/models/Certification";
import Achievement from "@/models/Achievement";
import SocialLink from "@/models/SocialLink";
import { certificationSchema, achievementSchema, socialLinkSchema } from "@/lib/validations";

async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");
}

// ---------- Certification ----------
export async function upsertCertification(id: string | null, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const parsed = certificationSchema.parse({
    name: formData.get("name"),
    issuer: formData.get("issuer"),
    date: formData.get("date") || undefined,
    credentialUrl: formData.get("credentialUrl") || undefined,
    credentialId: formData.get("credentialId") || undefined,
    image: formData.get("image") || undefined,
    displayOrder: formData.get("displayOrder") || 0,
  });

  if (id) await Certification.findByIdAndUpdate(id, parsed);
  else await Certification.create(parsed);

  revalidatePath("/");
  revalidatePath("/admin/certifications");
  redirect("/admin/certifications");
}

export async function deleteCertification(id: string) {
  await requireAdmin();
  await connectDB();
  await Certification.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/admin/certifications");
}

// ---------- Achievement ----------
export async function upsertAchievement(id: string | null, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const parsed = achievementSchema.parse({
    kind: formData.get("kind") || undefined,
    title: formData.get("title"),
    organization: formData.get("organization"),
    date: formData.get("date") || undefined,
    description: formData.get("description") || undefined,
    url: formData.get("url") || undefined,
    image: formData.get("image") || undefined,
    displayOrder: formData.get("displayOrder") || 0,
  });

  if (id) await Achievement.findByIdAndUpdate(id, parsed);
  else await Achievement.create(parsed);

  revalidatePath("/");
  revalidatePath("/admin/achievements");
  redirect("/admin/achievements");
}

export async function deleteAchievement(id: string) {
  await requireAdmin();
  await connectDB();
  await Achievement.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/admin/achievements");
}

// ---------- Social Link ----------
export async function upsertSocialLink(id: string | null, formData: FormData) {
  await requireAdmin();
  await connectDB();

  const parsed = socialLinkSchema.parse({
    platform: formData.get("platform"),
    label: formData.get("label"),
    url: formData.get("url"),
    icon: formData.get("icon") || undefined,
    displayOrder: formData.get("displayOrder") || 0,
    enabled: formData.get("enabled") === "on",
  });

  if (id) await SocialLink.findByIdAndUpdate(id, parsed);
  else await SocialLink.create(parsed);

  revalidatePath("/");
  revalidatePath("/admin/social-links");
  redirect("/admin/social-links");
}

export async function deleteSocialLink(id: string) {
  await requireAdmin();
  await connectDB();
  await SocialLink.findByIdAndDelete(id);
  revalidatePath("/");
  revalidatePath("/admin/social-links");
}
