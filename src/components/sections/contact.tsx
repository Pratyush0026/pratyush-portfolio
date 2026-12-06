"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { VIEWPORT, rise, stagger } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

interface ContactProps {
  title: string;
  subtitle?: string;
  email: string;
}

export function Contact({ title, subtitle, email }: ContactProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    setStatus("loading");
    setErrors({});

    const toastId = toast.loading("Sending your message…");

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
        toast.error("Message not sent", {
          id: toastId,
          description: data?.message || "Please check the highlighted fields and try again.",
        });
        return;
      }

      setStatus("success");
      toast.success("Message sent", {
        id: toastId,
        description: "Thanks for reaching out. I read every message and will reply soon.",
        duration: 6000,
      });
      formEl.reset();
    } catch (err) {
      console.error("[contact] submit error:", err);
      setStatus("error");
      toast.error("Something went wrong", {
        id: toastId,
        description: `Please try again, or email me directly at ${email}.`,
      });
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-line">
      <div className="container-content grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow="08 — Contact" title={title} subtitle={subtitle} />
          <motion.a
            href={`mailto:${email}`}
            variants={rise}
            custom={0.4}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="focus-ring link-underline mt-6 inline-block pb-0.5 font-mono text-sm text-brass"
          >
            {email}
          </motion.a>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          variants={stagger(0.1, 0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="space-y-5"
        >
          <motion.div variants={rise} className="grid gap-5 sm:grid-cols-2">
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
          </motion.div>

          <motion.div variants={rise}>
            <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-fg-muted">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              className="focus-ring w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm outline-none"
            />
          </motion.div>

          <motion.div variants={rise}>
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
          </motion.div>

          <motion.div variants={rise}>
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
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
}
