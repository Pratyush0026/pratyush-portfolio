import Link from "next/link";
import { connectDB } from "@/lib/db";
import Project from "@/models/Project";
import { upsertProject, deleteProject } from "@/lib/actions/content";
import { AdminHeader, SubmitButton, DeleteButton, inputClass, labelClass } from "@/components/admin/ui";

export default async function AdminProjectsPage() {
  await connectDB();
  const items = await Project.find().sort({ displayOrder: 1 }).lean<
    { _id: string; title: string; slug: string; category: string; published: boolean }[]
  >();

  return (
    <div>
      <AdminHeader title="Projects" description="The star feature — keep this section strong." />

      <form action={upsertProject.bind(null, null)} className="space-y-4 rounded-xl border border-line p-5">
        <p className="eyebrow">Add new project</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Title</label>
            <input name="title" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Slug (leave blank to auto-generate)</label>
            <input name="slug" className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Short description</label>
          <input name="shortDescription" required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Full description</label>
          <textarea name="description" rows={3} className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Problem</label>
            <textarea name="problem" rows={2} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Solution / approach</label>
            <textarea name="solution" rows={2} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Challenges</label>
            <textarea name="challenges" rows={2} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Results</label>
            <textarea name="results" rows={2} className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Learnings</label>
          <textarea name="learnings" rows={2} className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Technologies (comma separated)</label>
            <input name="technologies" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Category</label>
            <input name="category" placeholder="Full Stack" className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>GitHub URL</label>
            <input name="githubUrl" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Live URL</label>
            <input name="liveUrl" className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Cover image URL</label>
            <input name="coverImage" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Gallery image URLs (comma separated)</label>
            <input name="gallery" className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Role</label>
            <input name="role" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Team size</label>
            <input name="teamSize" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Date</label>
            <input name="date" placeholder="Aug 2024 – Sep 2024" className={inputClass} />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="featured" /> Featured
          </label>
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="published" defaultChecked /> Published
          </label>
          <div className="flex items-center gap-2">
            <label className="text-sm text-fg-muted">Order</label>
            <input name="displayOrder" type="number" defaultValue={items.length} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
          </div>
        </div>
        <SubmitButton label="Add project" />
      </form>

      <div className="mt-8 space-y-3">
        {items.map((item) => (
          <div key={item._id} className="flex items-center justify-between rounded-xl border border-line p-4">
            <div>
              <p className="font-medium text-fg">{item.title}</p>
              <p className="text-xs text-fg-muted">
                /{item.slug} · {item.category} · {item.published ? "Published" : "Draft"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/projects/${item._id}/edit`}
                className="focus-ring rounded-full border border-line px-3 py-1.5 text-xs hover:border-brass hover:text-brass"
              >
                Edit
              </Link>
              <DeleteButton action={deleteProject.bind(null, item._id)} />
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-fg-muted">No projects yet.</p>}
      </div>
    </div>
  );
}
