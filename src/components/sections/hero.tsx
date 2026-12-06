import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { LinkButton } from "@/components/ui/link-button";
import { DayLog } from "@/components/sections/day-log";
import { cn } from "@/lib/utils";

const FOCUS_AREAS = ["Agentic AI", "LLM apps", "RAG", "MERN & MEAN"];

const AVAILABILITY_DOT: Record<string, string> = {
  open: "bg-emerald-500",
  selective: "bg-amber-500",
  closed: "bg-red-500",
};

const ICONS: Record<string, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

interface HeroProps {
  profile: {
    name: string;
    headline: string;
    positioningStatement: string;
    availability: string;
    availabilityMessage: string;
    location: string;
    resumeUrl?: string;
  } | null;
  currentRole?: string;
  nowBuilding?: { title: string; slug: string };
  socialLinks: { platform: string; label: string; url: string; icon?: string }[];
}

function delay(ms: number): React.CSSProperties {
  return { animationDelay: `${ms}ms` };
}

export function Hero({ profile, currentRole, nowBuilding, socialLinks }: HeroProps) {
  const links = socialLinks.filter((s) => s.url);
  const words = (profile?.headline ?? "").split(" ");

  return (
    <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] animate-drift rounded-full bg-brass/20 blur-[120px]"
      />

      <div className="container-content relative grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="eyebrow mb-6 animate-fade-up">{FOCUS_AREAS.join(" · ")}</p>

          <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-fg sm:text-5xl lg:text-6xl">
            {words.map((word, i) => {
              const isLast = i === words.length - 1;
              return (
                <span key={`${word}-${i}`}>
                  <span className="inline-block overflow-hidden pb-2 align-bottom">
                    <span
                      className={cn("inline-block animate-rise", isLast && "pr-2 italic text-brass")}
                      style={delay(100 + i * 80)}
                    >
                      {word}
                    </span>
                  </span>{" "}
                </span>
              );
            })}
          </h1>

          <p
            className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-fg-muted sm:text-lg"
            style={delay(450)}
          >
            {profile?.positioningStatement}
          </p>

          <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-3" style={delay(550)}>
            <LinkButton href="#projects" variant="primary">
              See the work
            </LinkButton>
            <LinkButton href="#contact" variant="secondary">
              Let&apos;s talk
            </LinkButton>
            {profile?.resumeUrl && (
              <LinkButton href={profile.resumeUrl} target="_blank" variant="ghost">
                Resume <ArrowUpRight size={14} />
              </LinkButton>
            )}
          </div>

          {links.length > 0 && (
            <div className="mt-8 flex animate-fade-up items-center gap-4" style={delay(700)}>
              {links.map((link) => {
                const Icon = ICONS[link.icon ?? link.platform] ?? Mail;
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target={link.platform === "email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="focus-ring text-fg-muted transition-colors hover:text-brass"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div className="animate-fade-up space-y-4" style={delay(300)}>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-sm">
            {currentRole && <StatusItem label="Current" value={currentRole} wide />}
            {profile?.location && <StatusItem label="Base" value={profile.location} />}
            <StatusItem
              label="Status"
              value={
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span
                      className={cn(
                        "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60",
                        AVAILABILITY_DOT[profile?.availability ?? "open"]
                      )}
                    />
                    <span
                      className={cn(
                        "relative inline-flex h-2 w-2 rounded-full",
                        AVAILABILITY_DOT[profile?.availability ?? "open"]
                      )}
                    />
                  </span>
                  {profile?.availability === "closed" ? "Heads down" : "Open to work"}
                </span>
              }
            />
            {nowBuilding && (
              <StatusItem
                label="Now building"
                wide
                value={
                  <Link
                    href={`/projects/${nowBuilding.slug}`}
                    className="focus-ring inline-flex items-center gap-1 hover:text-brass"
                  >
                    {nowBuilding.title} <ArrowUpRight size={13} />
                  </Link>
                }
              />
            )}
          </dl>

          <DayLog />
        </div>
      </div>
    </section>
  );
}

function StatusItem({
  label,
  value,
  wide,
}: {
  label: string;
  value: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={cn("bg-bg-alt px-4 py-3", wide && "col-span-2")}>
      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">{label}</dt>
      <dd className="mt-1 text-fg">{value}</dd>
    </div>
  );
}
