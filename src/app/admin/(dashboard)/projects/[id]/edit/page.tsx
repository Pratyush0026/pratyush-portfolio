import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Project from "@/models/Project";
import { upsertProject } from "@/lib/actions/content";
import { AdminHeader, SubmitButton, inputClass, labelClass } from "@/components/admin/ui";

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  await connectDB();
  const item = await Project.findById(params.id).lean<{
    _id: string;
    title: string;
    slug: string;
    shortDescription: string;
    description?: string;
    problem?: string;
    solution?: string;
    challenges?: string;
    results?: string;
    learnings?: string;
    technologies: string[];
    category: string;
    githubUrl?: string;
    liveUrl?: string;
    coverImage?: string;
    gallery: string[];
    role?: string;
    teamSize?: string;
    date?: string;
    featured: boolean;
    published: boolean;
    displayOrder: number;
  }>();
  if (!item) notFound();

  return (
    <div>
      <AdminHeader title={`Edit — ${item.title}`} />
      <form action={upsertProject.bind(null, params.id)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Title</label>
            <input name="title" defaultValue={item.title} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Slug</label>
            <input name="slug" defaultValue={item.slug} className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Short description</label>
          <input name="shortDescription" defaultValue={item.shortDescription} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Full description</label>
          <textarea name="description" defaultValue={item.description} rows={3} className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Problem</label>
            <textarea name="problem" defaultValue={item.problem} rows={2} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Solution / approach</label>
            <textarea name="solution" defaultValue={item.solution} rows={2} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Challenges</label>
            <textarea name="challenges" defaultValue={item.challenges} rows={2} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Results</label>
            <textarea name="results" defaultValue={item.results} rows={2} className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass}>Learnings</label>
          <textarea name="learnings" defaultValue={item.learnings} rows={2} className={inputClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Technologies (comma separated)</label>
            <input name="technologies" defaultValue={item.technologies?.join(", ")} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Category</label>
            <input name="category" defaultValue={item.category} className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>GitHub URL</label>
            <input name="githubUrl" defaultValue={item.githubUrl} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Live URL</label>
            <input name="liveUrl" defaultValue={item.liveUrl} className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Cover image URL</label>
            <input name="coverImage" defaultValue={item.coverImage} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Gallery image URLs (comma separated)</label>
            <input name="gallery" defaultValue={item.gallery?.join(", ")} className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Role</label>
            <input name="role" defaultValue={item.role} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Team size</label>
            <input name="teamSize" defaultValue={item.teamSize} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Date</label>
            <input name="date" defaultValue={item.date} className={inputClass} />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="featured" defaultChecked={item.featured} /> Featured
          </label>
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="published" defaultChecked={item.published} /> Published
          </label>
          <div className="flex items-center gap-2">
            <label className="text-sm text-fg-muted">Order</label>
            <input name="displayOrder" type="number" defaultValue={item.displayOrder} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
          </div>
        </div>
        <SubmitButton label="Save changes" />
      </form>
    </div>
  );
}
