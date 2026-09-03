import Link from "next/link";
import { connectDB } from "@/lib/db";
import Skill from "@/models/Skill";
import { upsertSkill, deleteSkill } from "@/lib/actions/content";
import { AdminHeader, SubmitButton, DeleteButton, inputClass, labelClass } from "@/components/admin/ui";

export default async function AdminSkillsPage() {
  await connectDB();
  const items = await Skill.find().sort({ category: 1, displayOrder: 1 }).lean<
    { _id: string; name: string; category: string; featured: boolean }[]
  >();

  const grouped = items.reduce<Record<string, typeof items>>((acc, s) => {
    acc[s.category] = acc[s.category] || [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <div>
      <AdminHeader title="Skills" description="Group by category — categories are free text, so you control the taxonomy." />

      <form action={upsertSkill.bind(null, null)} className="grid gap-4 rounded-xl border border-line p-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <p className="eyebrow">Add new skill</p>
        </div>
        <div>
          <label className={labelClass}>Name</label>
          <input name="name" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Category</label>
          <input name="category" required placeholder="Frontend" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Years of experience</label>
          <input name="yearsOfExperience" type="number" className={inputClass} />
        </div>
        <div className="flex items-end gap-6">
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="featured" /> Featured
          </label>
          <div className="flex items-center gap-2">
            <label className="text-sm text-fg-muted">Order</label>
            <input name="displayOrder" type="number" defaultValue={items.length} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
          </div>
        </div>
        <div className="sm:col-span-2">
          <SubmitButton label="Add skill" />
        </div>
      </form>

      <div className="mt-8 space-y-6">
        {Object.entries(grouped).map(([category, skills]) => (
          <div key={category}>
            <p className="eyebrow mb-3">{category}</p>
            <div className="space-y-2">
              {skills.map((s) => (
                <div key={s._id} className="flex items-center justify-between rounded-lg border border-line px-4 py-2.5">
                  <p className="text-sm text-fg">
                    {s.name} {s.featured && <span className="text-brass">★</span>}
                  </p>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/skills/${s._id}/edit`}
                      className="focus-ring rounded-full border border-line px-3 py-1.5 text-xs hover:border-brass hover:text-brass"
                    >
                      Edit
                    </Link>
                    <DeleteButton action={deleteSkill.bind(null, s._id)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-fg-muted">No skills yet.</p>}
      </div>
    </div>
  );
}
