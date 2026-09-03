"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

interface ContactProps {
  title: string;
  subtitle?: string;
  email: string;
}

const SUCCESS_TOASTS = [
  {
    title: "Message Dispatched! 🚀",
    description: "Your message just landed in Pratyush's inbox. Unlike unread newsletters, this one will actually get read!",
  },
  {
    title: "Transmission Received! 📡",
    description: "Message delivered! Pratyush has been alerted — expected reply time: faster than Next.js hot reload.",
  },
  {
    title: "Signal Acquired! ⚡",
    description: "Your message made it through the matrix! A real human (specifically Pratyush) will get back to you shortly.",
  },
  {
    title: "Bypassed Spam Filters! ✉️",
    description: "Success! Your message avoided spam filter purgatory. Stay tuned for a swift response.",
  },
];

export function Contact({ title, subtitle, email }: ContactProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setStatus("loading");
    setErrors({});

    const toastId = toast.loading("Encrypting bytes & bypassing spam filters...", {
      description: "Connecting directly to Pratyush's terminal...",
    });

    const form = new FormData(formEl);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      subject: form.get("subject"),
      message: form.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data?.fieldErrors) setErrors(data.fieldErrors);
        setStatus("error");
        toast.error("Hold up! 🛑", {
          id: toastId,
          description: data?.message || "Check the fields above. Help the server help you!",
        });
        return;
      }

      setStatus("success");
      const randomToast = SUCCESS_TOASTS[Math.floor(Math.random() * SUCCESS_TOASTS.length)];
      toast.success(randomToast.title, {
        id: toastId,
        description: randomToast.description,
        duration: 6000,
      });
      formEl.reset();
    } catch (err) {
      console.error("[contact] submit error:", err);
      setStatus("error");
      toast.error("Packet Dropped! ⚠️", {
        id: toastId,
        description: "Even enterprise APIs hit hiccups sometimes. Double-check your connection and give it another spin!",
      });
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-line">
      <div className="container-content grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="07 — Contact" title={title} subtitle={subtitle} />
          <a
            href={`mailto:${email}`}
            className="focus-ring mt-6 inline-block font-mono text-sm text-brass hover:underline"
          >
            {email}
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-fg-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="focus-ring w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-fg-muted">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="focus-ring w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-fg-muted">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              className="focus-ring w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm outline-none"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-fg-muted">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              className="focus-ring w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm outline-none"
            />
            {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
          </div>

          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send message <Send size={14} />
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  );
}
