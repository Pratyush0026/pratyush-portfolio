"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { VIEWPORT, rise, stagger } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

interface ContactProps {
  title: string;
  subtitle?: string;
  email: string;
}

interface Draft {
  name: string;
  subject: string;
  message: string;
}

const INPUT_CLASS =
  "focus-ring w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm outline-none";

function buildLinks(to: string, { name, subject, message }: Draft) {
  const su = subject.trim() || `Hello from ${name.trim() || "your portfolio"}`;
  const body = name.trim() ? `${message}\n\n— ${name.trim()}` : message;
  const q = encodeURIComponent;

  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${q(to)}&su=${q(su)}&body=${q(body)}`,
    mailto: `mailto:${to}?subject=${q(su)}&body=${q(body)}`,
  };
}

export function Contact({ title, subtitle, email }: ContactProps) {
  const [draft, setDraft] = useState<Draft>({ name: "", subject: "", message: "" });
  const links = buildLinks(email, draft);

  const update = (field: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDraft((current) => ({ ...current, [field]: e.target.value }));

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.open(links.gmail, "_blank", "noopener,noreferrer");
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
                value={draft.name}
                onChange={update("name")}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-fg-muted">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                placeholder="Let's work together"
                value={draft.subject}
                onChange={update("subject")}
                className={INPUT_CLASS}
              />
            </div>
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
              value={draft.message}
              onChange={update("message")}
              className={INPUT_CLASS}
            />
          </motion.div>

          <motion.div variants={rise} className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button type="submit">
              Write in Gmail <Send size={14} />
            </Button>
            <a
              href={links.mailto}
              className="focus-ring link-underline pb-0.5 text-sm text-fg-muted hover:text-fg"
            >
              or use your own mail app
            </a>
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
}
