"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

const AVAILABILITY_DOT: Record<string, string> = {
  open: "bg-emerald-500",
  selective: "bg-amber-500",
  closed: "bg-red-500",
};

interface NavbarProps {
  profile: { name: string; resumeUrl?: string; availability?: string; availabilityMessage?: string } | null;
}

export function Navbar({ profile }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const firstName = profile?.name?.split(" ")[0] ?? "Portfolio";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled ? "backdrop-blur-md bg-bg/85 border-b border-line" : "bg-transparent"
      )}
    >
      <div className="container-content flex h-16 items-center justify-between">
        <Link href="/" className="focus-ring font-display text-lg font-medium tracking-tight">
          {firstName}
          <span className="text-brass">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring text-sm text-fg-muted hover:text-fg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          {profile?.availabilityMessage && (
            <span className="flex items-center gap-1.5 text-xs text-fg-muted">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  AVAILABILITY_DOT[profile.availability ?? "open"]
                )}
              />
              {profile.availabilityMessage}
            </span>
          )}
          <ThemeToggle />
          {profile?.resumeUrl ? (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg hover:opacity-85 transition-opacity"
            >
              Resume <ArrowUpRight size={14} />
            </a>
          ) : (
            <a
              href="#contact"
              className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg hover:opacity-85 transition-opacity"
            >
              Let&apos;s talk
            </a>
          )}
        </div>

        <button
          className="focus-ring lg:hidden p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-line bg-bg">
          <nav className="container-content flex flex-col py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring py-3 text-sm text-fg-muted hover:text-fg border-b border-line last:border-none"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center justify-between pt-4">
              <ThemeToggle />
              {profile?.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg"
                >
                  Resume <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
