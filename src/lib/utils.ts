import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

export function formatDateRange(start?: string, end?: string, current?: boolean) {
  if (!start) return "";
  if (current) return `${start} — Present`;
  if (!end) return start;
  return `${start} — ${end}`;
}

/**
 * Strips Mongoose/BSON internals (ObjectId, Buffer, Date instances) from
 * `.lean()` query results so they're safe to pass as props into Client
 * Components. Without this, React logs "Only plain objects can be passed
 * to Client Components" for every _id in the tree.
 */
export function serialize<T>(data: T): T {
  return JSON.parse(JSON.stringify(data));
}
