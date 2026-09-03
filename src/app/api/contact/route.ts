import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import ContactMessage from "@/models/ContactMessage";
import SiteSettings from "@/models/SiteSettings";
import { contactMessageSchema } from "@/lib/validations";
import { sendEmail } from "@/lib/email";

// Simple in-memory rate limit (per server instance). For multi-instance
// production deployments, swap this for a shared store (e.g. Upstash Redis).
const rateLimit = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (rateLimit.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  rateLimit.set(ip, timestamps);
  return timestamps.length > MAX_REQUESTS;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many messages sent. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactMessageSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return NextResponse.json(
      { message: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    await ContactMessage.create(parsed.data);

    const settings = await SiteSettings.findOne().lean<{ contactEmail?: string }>();
    const to = settings?.contactEmail || process.env.CONTACT_EMAIL || process.env.EMAIL_FROM;

    if (to) {
      await sendEmail({
        to,
        subject: `New portfolio message: ${parsed.data.subject || "No subject"}`,
        text: `From: ${parsed.data.name} <${parsed.data.email}>\n\n${parsed.data.message}`,
      });
    }

    return NextResponse.json({ message: "Message sent." }, { status: 200 });
  } catch (err) {
    console.error("[contact] failed:", err);
    return NextResponse.json(
      { message: "Something went wrong on our end. Please try again shortly." },
      { status: 500 }
    );
  }
}
