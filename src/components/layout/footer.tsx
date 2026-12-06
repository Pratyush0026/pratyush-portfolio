import Link from "next/link";
import { Github, Linkedin, Mail, Code2, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  code: Code2,
  "code-2": Code2,
};

interface FooterProps {
  profile: { name: string; email: string; resumeUrl?: string } | null;
  socialLinks: { platform: string; label: string; url: string; icon?: string }[];
}

export function Footer({ profile, socialLinks }: FooterProps) {
  const year = new Date().getFullYear();
  const links = socialLinks.filter((s) => s.url);

  return (
    <footer className="border-t border-line">
      <div className="container-content flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-lg font-medium">{profile?.name ?? "Portfolio"}</p>
          <p className="mt-1 max-w-sm text-sm text-fg-muted">
            Full-stack AI engineer across MERN and MEAN. LLM products, agentic workflows and the
            enterprise systems they plug into.
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            AI · Full stack · Product · Shipping
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <div className="flex items-center gap-4">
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
          <p className="text-xs text-fg-muted">
            © {year} {profile?.name ?? ""}. Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}
