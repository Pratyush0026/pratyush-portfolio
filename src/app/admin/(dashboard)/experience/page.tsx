import Link from "next/link";
import { connectDB } from "@/lib/db";
import Experience from "@/models/Experience";
import { upsertExperience, deleteExperience } from "@/lib/actions/content";
import { AdminHeader, SubmitButton, DeleteButton, inputClass, labelClass } from "@/components/admin/ui";
import { formatDateRange } from "@/lib/utils";

export default async function AdminExperiencePage() {
  await connectDB();
  const items = await Experience.find().sort({ displayOrder: 1 }).lean<
    { _id: string; company: string; role: string; startDate: string; endDate?: string; current: boolean }[]
  >();

  return (
    <div>
      <AdminHeader title="Experience" description="Add roles, then edit or reorder them below." />

      <form action={upsertExperience.bind(null, null)} className="space-y-4 rounded-xl border border-line p-5">
        <p className="eyebrow">Add new role</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Company</label>
            <input name="company" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Role</label>
            <input name="role" required className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Start date</label>
            <input name="startDate" placeholder="Jul 2025" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>End date</label>
            <input name="endDate" placeholder="Present if current" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input name="location" className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Description</label>
          <textarea name="description" rows={2} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Achievements (one per line)</label>
          <textarea name="achievements" rows={4} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Technologies (comma separated)</label>
          <input name="technologies" className={inputClass} />
        </div>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="current" /> Current role
          </label>
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="featured" /> Featured
          </label>
          <div className="flex items-center gap-2">
            <label className="text-sm text-fg-muted">Order</label>
            <input name="displayOrder" type="number" defaultValue={items.length} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
          </div>
        </div>
        <SubmitButton label="Add role" />
      </form>

      <div className="mt-8 space-y-3">
        {items.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between rounded-xl border border-line p-4"
          >
            <div>
              <p className="font-medium text-fg">
                {item.role} · {item.company}
              </p>
              <p className="text-xs text-fg-muted">
                {formatDateRange(item.startDate, item.endDate, item.current)}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/experience/${item._id}/edit`}
                className="focus-ring rounded-full border border-line px-3 py-1.5 text-xs hover:border-brass hover:text-brass"
              >
                Edit
              </Link>
              <DeleteButton action={deleteExperience.bind(null, item._id)} />
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-fg-muted">No experience entries yet.</p>}
      </div>
    </div>
  );
}
