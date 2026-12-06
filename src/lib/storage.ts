import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { put } from "@vercel/blob";

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "application/pdf",
]);

const MAX_SIZE_BYTES = 8 * 1024 * 1024;

// Local disk works for development. On Vercel the filesystem is read-only, so use "vercel-blob".
export async function saveUpload(file: File): Promise<string> {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error("Unsupported file type. Allowed: PNG, JPEG, WEBP, SVG, PDF.");
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw new Error("File is too large. Maximum size is 8MB.");
  }

  const ext = file.name.split(".").pop() || "bin";
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const provider = process.env.STORAGE_PROVIDER ?? "local";

  if (provider === "vercel-blob") {
    const blob = await put(`uploads/${fileName}`, file, {
      access: "public",
      contentType: file.type,
    });
    return blob.url;
  }

  if (provider === "local") {
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });
    await writeFile(path.join(uploadsDir, fileName), Buffer.from(await file.arrayBuffer()));
    return `/uploads/${fileName}`;
  }

  throw new Error(`Storage provider "${provider}" is not supported.`);
}
