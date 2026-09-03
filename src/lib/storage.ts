import { writeFile, mkdir } from "fs/promises";
import path from "path";

/**
 * Object storage abstraction for admin uploads (profile photo, project
 * images, certificate/achievement images, resume PDF).
 *
 * Default driver: local disk under /public/uploads, so the app works
 * without any cloud storage account. For production on Vercel (whose
 * filesystem is read-only/ephemeral), swap this for an S3-compatible
 * driver (e.g. Vercel Blob, Cloudinary, or AWS S3) — the calling code
 * (upload API route) never needs to change.
 */

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "application/pdf",
]);

const MAX_SIZE_BYTES = 8 * 1024 * 1024; // 8MB

export async function saveUpload(file: File): Promise<string> {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error("Unsupported file type. Allowed: PNG, JPEG, WEBP, SVG, PDF.");
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw new Error("File is too large. Maximum size is 8MB.");
  }

  const provider = process.env.STORAGE_PROVIDER ?? "local";

  if (provider === "local") {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const ext = file.name.split(".").pop() || "bin";
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });
    await writeFile(path.join(uploadsDir, safeName), buffer);

    return `/uploads/${safeName}`;
  }

  throw new Error(
    `Storage provider "${provider}" is not implemented. Add it in src/lib/storage.ts.`
  );
}
