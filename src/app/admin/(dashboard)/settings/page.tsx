import { connectDB } from "@/lib/db";
import SiteSettings from "@/models/SiteSettings";
import { updateSiteSettings } from "@/lib/actions/settings";
import { AdminHeader, SubmitButton, inputClass, labelClass } from "@/components/admin/ui";

const DEFAULT_SECTIONS = [
  "hero",
  "metrics",
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "achievements",
  "testimonials",
  "contact",
];

export default async function AdminSettingsPage() {
  await connectDB();
  const settings = await SiteSettings.findOne().lean<{
    siteTitle: string;
    siteDescription?: string;
    accentColor?: string;
    defaultTheme?: string;
    contactEmail: string;
    sections?: { key: string; title?: string; subtitle?: string; enabled: boolean; displayOrder: number }[];
  }>();

  const sections =
    settings?.sections?.length
      ? settings.sections
      : DEFAULT_SECTIONS.map((key, i) => ({ key, title: "", subtitle: "", enabled: true, displayOrder: i }));

  return (
    <div>
      <AdminHeader title="Site settings" description="Global configuration and homepage section control." />

      <form action={updateSiteSettings} className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Site title</label>
            <input name="siteTitle" defaultValue={settings?.siteTitle} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Contact email</label>
            <input name="contactEmail" type="email" defaultValue={settings?.contactEmail} required className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Site description</label>
          <textarea name="siteDescription" defaultValue={settings?.siteDescription} rows={2} className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Accent color</label>
            <input name="accentColor" type="color" defaultValue={settings?.accentColor ?? "#C9972F"} className="h-11 w-full rounded-lg border border-line bg-bg px-2" />
          </div>
          <div>
            <label className={labelClass}>Default theme</label>
            <select name="defaultTheme" defaultValue={settings?.defaultTheme ?? "system"} className={inputClass}>
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-3">Homepage sections</p>
          <div className="space-y-2">
            {sections.map((section, i) => (
              <div key={section.key} className="grid grid-cols-[auto_1fr_1fr_auto] items-center gap-3 rounded-lg border border-line p-3">
                <input type="hidden" name="section_key" value={section.key} />
                <label className="flex items-center gap-2 text-xs text-fg-muted">
                  <input type="checkbox" name="section_enabled" value={section.key} defaultChecked={section.enabled} />
                  {section.key}
                </label>
                <input
                  name="section_title"
                  defaultValue={section.title}
                  placeholder="Title override"
                  className="rounded-lg border border-line bg-bg px-2.5 py-1.5 text-xs"
                />
                <input
                  name="section_subtitle"
                  defaultValue={section.subtitle}
                  placeholder="Subtitle override"
                  className="rounded-lg border border-line bg-bg px-2.5 py-1.5 text-xs"
                />
                <input
                  name="section_order"
                  type="number"
                  defaultValue={section.displayOrder ?? i}
                  className="w-16 rounded-lg border border-line bg-bg px-2 py-1.5 text-xs"
                />
              </div>
            ))}
          </div>
        </div>

        <SubmitButton label="Save settings" />
      </form>
    </div>
  );
}
