import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Skill from "@/models/Skill";
import { upsertSkill } from "@/lib/actions/content";
import { AdminHeader, SubmitButton, inputClass, labelClass } from "@/components/admin/ui";

export default async function EditSkillPage({ params }: { params: { id: string } }) {
  await connectDB();
  const item = await Skill.findById(params.id).lean<{
    _id: string;
    name: string;
    category: string;
    yearsOfExperience?: number;
    featured: boolean;
    displayOrder: number;
  }>();
  if (!item) notFound();

  return (
    <div>
      <AdminHeader title={`Edit — ${item.name}`} />
      <form action={upsertSkill.bind(null, params.id)} className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Name</label>
          <input name="name" defaultValue={item.name} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Category</label>
          <input name="category" defaultValue={item.category} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Years of experience</label>
          <input name="yearsOfExperience" type="number" defaultValue={item.yearsOfExperience} className={inputClass} />
        </div>
        <div className="flex items-end gap-6">
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="featured" defaultChecked={item.featured} /> Featured
          </label>
          <div className="flex items-center gap-2">
            <label className="text-sm text-fg-muted">Order</label>
            <input name="displayOrder" type="number" defaultValue={item.displayOrder} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
          </div>
        </div>
        <div className="sm:col-span-2">
          <SubmitButton label="Save changes" />
        </div>
      </form>
    </div>
  );
}
