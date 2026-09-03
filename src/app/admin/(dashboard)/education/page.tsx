import Link from "next/link";
import { connectDB } from "@/lib/db";
import Education from "@/models/Education";
import { upsertEducation, deleteEducation } from "@/lib/actions/content";
import { AdminHeader, SubmitButton, DeleteButton, inputClass, labelClass } from "@/components/admin/ui";

export default async function AdminEducationPage() {
  await connectDB();
  const items = await Education.find().sort({ displayOrder: 1 }).lean<
    { _id: string; institution: string; degree: string }[]
  >();

  return (
    <div>
      <AdminHeader title="Education" />

      <form action={upsertEducation.bind(null, null)} className="space-y-4 rounded-xl border border-line p-5">
        <p className="eyebrow">Add new entry</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Institution</label>
            <input name="institution" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Degree</label>
            <input name="degree" required className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Field</label>
            <input name="field" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input name="location" className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Start</label>
            <input name="startDate" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>End</label>
            <input name="endDate" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Grade / CGPA</label>
            <input name="grade" className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Description</label>
          <textarea name="description" rows={2} className={inputClass} />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-fg-muted">Order</label>
          <input name="displayOrder" type="number" defaultValue={items.length} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
        </div>
        <SubmitButton label="Add entry" />
      </form>

      <div className="mt-8 space-y-3">
        {items.map((item) => (
          <div key={item._id} className="flex items-center justify-between rounded-xl border border-line p-4">
            <p className="text-sm text-fg">
              {item.degree} · {item.institution}
            </p>
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/education/${item._id}/edit`}
                className="focus-ring rounded-full border border-line px-3 py-1.5 text-xs hover:border-brass hover:text-brass"
              >
                Edit
              </Link>
              <DeleteButton action={deleteEducation.bind(null, item._id)} />
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-fg-muted">No education entries yet.</p>}
      </div>
    </div>
  );
}
