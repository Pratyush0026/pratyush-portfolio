import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Education from "@/models/Education";
import { upsertEducation } from "@/lib/actions/content";
import { AdminHeader, SubmitButton, inputClass, labelClass } from "@/components/admin/ui";

export default async function EditEducationPage({ params }: { params: { id: string } }) {
  await connectDB();
  const item = await Education.findById(params.id).lean<{
    _id: string;
    institution: string;
    degree: string;
    field?: string;
    location?: string;
    startDate: string;
    endDate?: string;
    grade?: string;
    description?: string;
    displayOrder: number;
  }>();
  if (!item) notFound();

  return (
    <div>
      <AdminHeader title={`Edit — ${item.institution}`} />
      <form action={upsertEducation.bind(null, params.id)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Institution</label>
            <input name="institution" defaultValue={item.institution} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Degree</label>
            <input name="degree" defaultValue={item.degree} required className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Field</label>
            <input name="field" defaultValue={item.field} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Location</label>
            <input name="location" defaultValue={item.location} className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Start</label>
            <input name="startDate" defaultValue={item.startDate} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>End</label>
            <input name="endDate" defaultValue={item.endDate} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Grade / CGPA</label>
            <input name="grade" defaultValue={item.grade} className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Description</label>
          <textarea name="description" defaultValue={item.description} rows={2} className={inputClass} />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-fg-muted">Order</label>
          <input name="displayOrder" type="number" defaultValue={item.displayOrder} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
        </div>
        <SubmitButton label="Save changes" />
      </form>
    </div>
  );
}
