"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";

const AVAILABILITY_DOT: Record<string, string> = {
  open: "bg-emerald-500",
  selective: "bg-amber-500",
  closed: "bg-red-500",
};

const PIPELINE = ["idea", "architecture", "development", "testing", "deployment", "monitoring"];

interface HeroProps {
  profile: {
    name: string;
    headline: string;
    positioningStatement: string;
    availability: string;
    availabilityMessage: string;
    resumeUrl?: string;
  } | null;
  socialLinks: { platform: string; label: string; url: string; icon?: string }[];
}

const ICONS: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export function Hero({ profile, socialLinks }: HeroProps) {
  const links = socialLinks.filter((s) => s.url);
  const firstName = profile?.name?.split(" ")[0] ?? "there";

  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="container-content grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${AVAILABILITY_DOT[profile?.availability ?? "open"]}`}
            />
            <span className="text-xs font-medium text-fg-muted">
              {profile?.availabilityMessage ?? "Available for opportunities"}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-fg sm:text-5xl lg:text-[3.4rem]"
          >
            Hi, I&apos;m {firstName}.
            <br />
            <span className="text-fg-muted">{profile?.headline}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-xl text-base text-fg-muted sm:text-lg"
          >
            {profile?.positioningStatement}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <LinkButton href="#projects" variant="primary">
              View my work
            </LinkButton>
            <LinkButton href="#contact" variant="secondary">
              Let&apos;s talk
            </LinkButton>
            {profile?.resumeUrl && (
              <LinkButton href={profile.resumeUrl} target="_blank" variant="ghost">
                Download resume <ArrowUpRight size={14} />
              </LinkButton>
            )}
          </motion.div>

          {links.length > 0 && (
            <div className="mt-8 flex items-center gap-4">
              {links.map((link) => {
                const Icon = ICONS[link.icon ?? link.platform] ?? Mail;
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target={link.platform === "email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="focus-ring text-fg-muted hover:text-brass transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <div className="rounded-2xl border border-line bg-bg-alt p-5 font-mono text-xs shadow-sm">
            <div className="flex items-center gap-1.5 pb-3 border-b border-line mb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-2 text-fg-muted">build --pipeline</span>
            </div>
            <ul className="space-y-2.5">
              {PIPELINE.map((stage, i) => (
                <motion.li
                  key={stage}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.12 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-brass">✓</span>
                  <span className="text-fg-muted">{stage}</span>
                  <span className="text-fg-muted/40">
                    {"·".repeat(Math.max(2, 18 - stage.length))}
                  </span>
                  <span className="text-emerald-500">ok</span>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="pt-2 text-fg"
              >
                <span className="text-brass">$</span> shipped_to_prod
                <span className="ml-1 animate-blink">▍</span>
              </motion.li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
