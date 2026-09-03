"use client";

import { useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";

export function AdminHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-8">
      <h1 className="font-display text-2xl font-medium">{title}</h1>
      {description && <p className="mt-1 text-sm text-fg-muted">{description}</p>}
    </div>
  );
}

export function SubmitButton({
  label = "Save",
  successMessage = "Changes saved successfully! ✨",
}: {
  label?: string;
  successMessage?: string;
}) {
  const { pending } = useFormStatus();
  const wasPending = useRef(false);

  useEffect(() => {
    if (wasPending.current && !pending) {
      toast.success(successMessage, {
        description: "Your portfolio content and database have been updated.",
        duration: 4000,
      });
    }
    wasPending.current = pending;
  }, [pending, successMessage]);

  return (
    <button
      type="submit"
      disabled={pending}
      className="focus-ring inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg hover:opacity-85 disabled:opacity-50"
    >
      {pending && <Loader2 size={14} className="animate-spin" />}
      {pending ? "Saving..." : label}
    </button>
  );
}

export function DeleteButton({
  action,
  label = "Delete",
}: {
  action: () => Promise<void>;
  label?: string;
}) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  return (
    <button
      type="button"
      disabled={deleting}
      onClick={async () => {
        if (!confirm("Delete this entry? This cannot be undone.")) return;
        setDeleting(true);
        const toastId = toast.loading("Deleting record...", {
          description: "Removing item from database...",
        });
        try {
          await action();
          toast.success("Entry deleted 🗑️", {
            id: toastId,
            description: "The item was permanently removed.",
            duration: 4000,
          });
          router.refresh();
        } catch {
          toast.error("Failed to delete ❌", {
            id: toastId,
            description: "An error occurred while deleting this item.",
          });
        } finally {
          setDeleting(false);
        }
      }}
      className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs text-fg-muted hover:border-red-400 hover:text-red-500 disabled:opacity-50"
    >
      {deleting ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />} {label}
    </button>
  );
}

export const inputClass =
  "focus-ring w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm outline-none";
export const labelClass = "mb-1.5 block text-xs font-medium text-fg-muted";
