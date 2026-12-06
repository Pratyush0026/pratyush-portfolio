"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#projects", label: "Work" },
  { href: "/#approach", label: "Process" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Stack" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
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
  const activeSection = useActiveSection();
  const reduceMotion = useReducedMotion();
  const pendingSection = useRef<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const firstName = profile?.name?.split(" ")[0] ?? "Portfolio";

  // Collapsing the menu shifts the page, which cancels a scroll already in flight,
  // so close first and scroll once the exit animation is done.
  function handleMobileLink(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    const id = href.slice(2);
    if (!document.getElementById(id)) return;
    event.preventDefault();
    pendingSection.current = id;
    setOpen(false);
  }

  function scrollToPendingSection() {
    const id = pendingSection.current;
    pendingSection.current = null;
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    window.history.pushState(null, "", `#${id}`);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled ? "backdrop-blur-md bg-bg/85 border-b border-line" : "bg-transparent"
      )}
    >
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-brass"
      />
      <div className="container-content flex h-16 items-center justify-between">
        <Link href="/" className="focus-ring font-display text-lg font-medium tracking-tight">
          {firstName}
          <span className="text-brass">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(2);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "focus-ring relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                  isActive ? "text-fg" : "text-fg-muted hover:text-fg"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    className="absolute inset-0 rounded-full bg-fg/[0.06]"
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            );
          })}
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
              href="/#contact"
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

      <AnimatePresence initial={false} onExitComplete={scrollToPendingSection}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-line bg-bg"
          >
            <nav className="container-content flex flex-col py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleMobileLink(event, link.href)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.04 }}
                  className="focus-ring py-3 text-sm text-fg-muted hover:text-fg border-b border-line last:border-none"
                >
                  {link.label}
                </motion.a>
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function useActiveSection() {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    setActive(null);
    const sections = NAV_LINKS.map((link) => document.getElementById(link.href.slice(2))).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;

    // A thin band across the middle of the viewport decides which section is "current".
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          setActive((current) => (entry.isIntersecting ? id : current === id ? null : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return active;
}
