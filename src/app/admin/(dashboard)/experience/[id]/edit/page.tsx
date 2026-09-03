import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Experience from "@/models/Experience";
import { upsertExperience } from "@/lib/actions/content";
import { AdminHeader, SubmitButton, inputClass, labelClass } from "@/components/admin/ui";

export default async function EditExperiencePage({ params }: { params: { id: string } }) {
  await connectDB();
  const item = await Experience.findById(params.id).lean<{
    _id: string;
    company: string;
    role: string;
    location?: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description?: string;
    achievements: string[];
    technologies: string[];
    featured: boolean;
    displayOrder: number;
  }>();
  if (!item) notFound();

  return (
    <div>
      <AdminHeader title={`Edit — ${item.role} at ${item.company}`} />

      <form action={upsertExperience.bind(null, params.id)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Company</label>
            <input name="company" defaultValue={item.company} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Role</label>
            <input name="role" defaultValue={item.role} required className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Start date</label>
            <input name="startDate" defaultValue={item.startDate} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>End date</label>
            <input name="endDate" defaultValue={item.endDate} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input name="location" defaultValue={item.location} className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Description</label>
          <textarea name="description" defaultValue={item.description} rows={2} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Achievements (one per line)</label>
          <textarea
            name="achievements"
            defaultValue={item.achievements?.join("\n")}
            rows={5}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Technologies (comma separated)</label>
          <input name="technologies" defaultValue={item.technologies?.join(", ")} className={inputClass} />
        </div>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="current" defaultChecked={item.current} /> Current role
          </label>
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="featured" defaultChecked={item.featured} /> Featured
          </label>
          <div className="flex items-center gap-2">
            <label className="text-sm text-fg-muted">Order</label>
            <input
              name="displayOrder"
              type="number"
              defaultValue={item.displayOrder}
              className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm"
            />
          </div>
        </div>
        <SubmitButton label="Save changes" />
      </form>
    </div>
  );
}
