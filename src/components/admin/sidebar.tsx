"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard,
  User,
  Briefcase,
  FolderKanban,
  Sparkles,
  GraduationCap,
  Award,
  BadgeCheck,
  Share2,
  Settings,
  Mail,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/profile", label: "Profile", icon: User },
  { href: "/admin/experience", label: "Experience", icon: Briefcase },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/skills", label: "Skills", icon: Sparkles },
  { href: "/admin/education", label: "Education", icon: GraduationCap },
  { href: "/admin/certifications", label: "Certifications", icon: BadgeCheck },
  { href: "/admin/achievements", label: "Achievements", icon: Award },
  { href: "/admin/social-links", label: "Social links", icon: Share2 },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-60 flex-col border-r border-line bg-bg-alt px-4 py-6">
      <p className="px-2 font-display text-lg font-medium">
        Admin<span className="text-brass">.</span>
      </p>

      <nav className="mt-8 flex-1 space-y-1">
        {NAV.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "focus-ring flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors",
                active ? "bg-fg text-bg" : "text-fg-muted hover:bg-line/40 hover:text-fg"
              )}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-line pt-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-fg-muted hover:bg-line/40 hover:text-fg"
        >
          <ExternalLink size={16} /> View site
        </a>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="focus-ring flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-fg-muted hover:bg-line/40 hover:text-fg"
        >
          <LogOut size={16} /> Sign out
        </button>
      </div>
    </aside>
  );
}
