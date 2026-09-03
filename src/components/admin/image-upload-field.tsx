"use client";

import { useState } from "react";
import Image from "next/image";
import { Loader2, Upload } from "lucide-react";
import { toast } from "sonner";
import { inputClass, labelClass } from "@/components/admin/ui";

interface ImageUploadFieldProps {
  name: string;
  label: string;
  defaultValue?: string;
}

export function ImageUploadField({ name, label, defaultValue }: ImageUploadFieldProps) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const toastId = toast.loading("Uploading asset...", {
      description: "Saving image file to storage...",
    });

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");
      setUrl(data.url);
      toast.success("Image uploaded! 🖼️", {
        id: toastId,
        description: "File path has been populated into the field.",
      });
    } catch (err) {
      toast.error("Upload failed ❌", {
        id: toastId,
        description: err instanceof Error ? err.message : "Failed to upload image file.",
      });
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className={labelClass}>{label}</label>
      <div className="flex items-center gap-3">
        {url && (
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-bg-alt">
            <Image src={url} alt="" width={48} height={48} className="h-full w-full object-cover" />
          </div>
        )}
        <input
          name={name}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste a URL, or upload a file →"
          className={inputClass}
        />
        <label className="focus-ring flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-line px-3 py-2.5 text-xs text-fg-muted hover:border-brass hover:text-brass">
          {uploading ? <Loader2 size={13} className="animate-spin" /> : <Upload size={13} />}
          Upload
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml,application/pdf"
            className="hidden"
            onChange={handleFile}
            disabled={uploading}
          />
        </label>
      </div>
    </div>
  );
}
