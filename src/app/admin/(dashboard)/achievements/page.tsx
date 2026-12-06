import Link from "next/link";
import Image from "next/image";
import { Award } from "lucide-react";
import { connectDB } from "@/lib/db";
import Achievement from "@/models/Achievement";
import { upsertAchievement, deleteAchievement } from "@/lib/actions/recognition";
import { AdminHeader, SubmitButton, DeleteButton, inputClass, labelClass } from "@/components/admin/ui";
import { ImageUploadField } from "@/components/admin/image-upload-field";

export default async function AdminAchievementsPage() {
  await connectDB();
  const items = await Achievement.find().sort({ displayOrder: 1 }).lean<
    { _id: string; title: string; organization: string; image?: string }[]
  >();

  return (
    <div>
      <AdminHeader
        title="Achievements"
        description="Awards, recognitions, competitions. Upload the certificate and it shows up in your homepage gallery with a lightbox."
      />

      <form action={upsertAchievement.bind(null, null)} className="space-y-4 rounded-xl border border-line p-5">
        <p className="eyebrow">Add new achievement</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Title</label>
            <input name="title" required placeholder="Performance Excellence Award" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Organization</label>
            <input name="organization" required placeholder="Quess Corp" className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Date</label>
            <input name="date" placeholder="e.g. Mar 2026" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>URL (optional)</label>
            <input name="url" className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Type</label>
          <select name="kind" defaultValue="award" className={inputClass}>
            <option value="award">Award</option>
            <option value="letter">Letter (recommendation, completion)</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Description</label>
          <textarea name="description" rows={2} className={inputClass} />
        </div>
        <ImageUploadField name="image" label="Certificate image" />
        <div className="flex items-center gap-2">
          <label className="text-sm text-fg-muted">Order</label>
          <input name="displayOrder" type="number" defaultValue={items.length} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
        </div>
        <SubmitButton label="Add achievement" />
      </form>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item._id} className="flex items-center gap-4 rounded-xl border border-line p-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-bg-alt">
              {item.image ? (
                <Image src={item.image} alt={item.title} width={56} height={56} className="h-full w-full object-cover" />
              ) : (
                <Award size={20} className="text-fg-muted/40" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-fg">{item.title}</p>
              <p className="text-xs text-fg-muted">{item.organization}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/achievements/${item._id}/edit`}
                className="focus-ring rounded-full border border-line px-3 py-1.5 text-xs hover:border-brass hover:text-brass"
              >
                Edit
              </Link>
              <DeleteButton action={deleteAchievement.bind(null, item._id)} />
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-fg-muted">No achievements yet.</p>}
      </div>
    </div>
  );
}
