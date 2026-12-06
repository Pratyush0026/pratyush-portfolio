import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Achievement from "@/models/Achievement";
import { upsertAchievement } from "@/lib/actions/recognition";
import { AdminHeader, SubmitButton, inputClass, labelClass } from "@/components/admin/ui";
import { ImageUploadField } from "@/components/admin/image-upload-field";

export default async function EditAchievementPage({ params }: { params: { id: string } }) {
  await connectDB();
  const item = await Achievement.findById(params.id).lean<{
    _id: string;
    kind?: "award" | "letter";
    title: string;
    organization: string;
    date?: string;
    description?: string;
    url?: string;
    image?: string;
    displayOrder: number;
  }>();
  if (!item) notFound();

  return (
    <div>
      <AdminHeader title={`Edit — ${item.title}`} />
      <form action={upsertAchievement.bind(null, params.id)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Title</label>
            <input name="title" defaultValue={item.title} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Organization</label>
            <input name="organization" defaultValue={item.organization} required className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Date</label>
            <input name="date" defaultValue={item.date} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>URL</label>
            <input name="url" defaultValue={item.url} className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Type</label>
          <select name="kind" defaultValue={item.kind ?? "award"} className={inputClass}>
            <option value="award">Award</option>
            <option value="letter">Letter (recommendation, completion)</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Description</label>
          <textarea name="description" defaultValue={item.description} rows={2} className={inputClass} />
        </div>
        <ImageUploadField name="image" label="Certificate image" defaultValue={item.image} />
        <div className="flex items-center gap-2">
          <label className="text-sm text-fg-muted">Order</label>
          <input name="displayOrder" type="number" defaultValue={item.displayOrder} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
        </div>
        <SubmitButton label="Save changes" />
      </form>
    </div>
  );
}
