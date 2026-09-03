import Link from "next/link";
import { connectDB } from "@/lib/db";
import Experience from "@/models/Experience";
import Project from "@/models/Project";
import Skill from "@/models/Skill";
import Certification from "@/models/Certification";
import Achievement from "@/models/Achievement";
import ContactMessage from "@/models/ContactMessage";
import { AdminHeader } from "@/components/admin/ui";

async function getCounts() {
  await connectDB();

  const [experienceCount, projectCount, skillCount, certCount, achievementCount, messageCount, unreadCount] =
    await Promise.all([
      Experience.countDocuments(),
      Project.countDocuments(),
      Skill.countDocuments(),
      Certification.countDocuments(),
      Achievement.countDocuments(),
      ContactMessage.countDocuments(),
      ContactMessage.countDocuments({ read: false }),
    ]);

  return { experienceCount, projectCount, skillCount, certCount, achievementCount, messageCount, unreadCount };
}

export default async function AdminDashboardPage() {
  let counts: Awaited<ReturnType<typeof getCounts>> | null = null;
  try {
    counts = await getCounts();
  } catch {
    counts = null;
  }

  if (!counts) {
    return (
      <div>
        <AdminHeader title="Dashboard" description="Overview of your portfolio content." />
        <p className="rounded-xl border border-line p-5 text-sm text-fg-muted">
          Couldn&apos;t reach the database just now. This is usually a transient connection issue —
          reload the page to try again.
        </p>
      </div>
    );
  }

  const { experienceCount, projectCount, skillCount, certCount, achievementCount, messageCount, unreadCount } =
    counts;

  const cards = [
    { label: "Experience entries", value: experienceCount, href: "/admin/experience" },
    { label: "Projects", value: projectCount, href: "/admin/projects" },
    { label: "Skills", value: skillCount, href: "/admin/skills" },
    { label: "Certifications", value: certCount, href: "/admin/certifications" },
    { label: "Achievements", value: achievementCount, href: "/admin/achievements" },
    { label: "Messages", value: `${unreadCount} unread / ${messageCount}`, href: "/admin/messages" },
  ];

  return (
    <div>
      <AdminHeader title="Dashboard" description="Overview of your portfolio content." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="focus-ring rounded-xl border border-line p-5 hover:border-brass/50"
          >
            <p className="text-2xl font-medium text-fg">{card.value}</p>
            <p className="mt-1 text-sm text-fg-muted">{card.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
