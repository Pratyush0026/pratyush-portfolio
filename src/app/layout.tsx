import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AuthProvider } from "@/components/providers/session-provider";
import { MotionProvider } from "@/components/providers/motion-provider";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { connectDB, withDbRetry } from "@/lib/db";
import Profile from "@/models/Profile";
import SiteSettings from "@/models/SiteSettings";
import SocialLink from "@/models/SocialLink";
import { serialize } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const settings = await withDbRetry(async () => {
      await connectDB();
      return SiteSettings.findOne().lean<{ siteTitle?: string; siteDescription?: string }>();
    });
    return {
      title: settings?.siteTitle || "Portfolio",
      description: settings?.siteDescription || "",
      metadataBase: process.env.NEXT_PUBLIC_SITE_URL
        ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
        : undefined,
    };
  } catch {
    return { title: "Portfolio" };
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let profile = null;
  let socialLinks: { platform: string; label: string; url: string; icon?: string }[] = [];

  try {
    const result = await withDbRetry(async () => {
      await connectDB();
      const [p, links] = await Promise.all([
        Profile.findOne().lean(),
        SocialLink.find({ enabled: true }).sort({ displayOrder: 1 }).lean(),
      ]);
      return { p, links };
    });
    profile = serialize(result.p);
    socialLinks = serialize(result.links as unknown as typeof socialLinks);
  } catch (err) {
    // DB not configured yet, or unreachable — render gracefully with empty state.
    console.error("[layout] failed to load profile/social links:", err);
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">
        <AuthProvider>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
          <MotionProvider>
            <Navbar profile={profile as unknown as { name: string; resumeUrl?: string; availability?: string; availabilityMessage?: string } | null} />
            <main>{children}</main>
            <Footer profile={profile as unknown as { name: string; email: string; resumeUrl?: string } | null} socialLinks={socialLinks} />
          </MotionProvider>
          <Toaster position="bottom-right" theme="system" richColors />
        </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
