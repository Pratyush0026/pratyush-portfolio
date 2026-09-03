import { connectDB } from "@/lib/db";
import SocialLink from "@/models/SocialLink";
import { upsertSocialLink, deleteSocialLink } from "@/lib/actions/recognition";
import { AdminHeader, SubmitButton, DeleteButton, inputClass, labelClass } from "@/components/admin/ui";

export default async function AdminSocialLinksPage() {
  await connectDB();
  const items = await SocialLink.find().sort({ displayOrder: 1 }).lean<
    { _id: string; platform: string; label: string; url: string; enabled: boolean; displayOrder: number }[]
  >();

  return (
    <div>
      <AdminHeader
        title="Social links"
        description="These power the navbar, hero, and footer icons. Disabled links are hidden from the public site."
      />

      <form action={upsertSocialLink.bind(null, null)} className="grid gap-4 rounded-xl border border-line p-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <p className="eyebrow">Add new link</p>
        </div>
        <div>
          <label className={labelClass}>Platform key</label>
          <input name="platform" required placeholder="github" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Label</label>
          <input name="label" required placeholder="GitHub" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>URL</label>
          <input name="url" required placeholder="https://github.com/username" className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Icon (lucide name)</label>
          <input name="icon" placeholder="github" className={inputClass} />
        </div>
        <div className="flex items-end gap-6">
          <label className="flex items-center gap-2 text-sm text-fg-muted">
            <input type="checkbox" name="enabled" defaultChecked /> Enabled
          </label>
          <div className="flex items-center gap-2">
            <label className="text-sm text-fg-muted">Order</label>
            <input name="displayOrder" type="number" defaultValue={items.length} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
          </div>
        </div>
        <div className="sm:col-span-2">
          <SubmitButton label="Add link" />
        </div>
      </form>

      <div className="mt-8 space-y-3">
        {items.map((item) => (
          <form key={item._id} action={upsertSocialLink.bind(null, item._id)} className="grid gap-3 rounded-xl border border-line p-4 sm:grid-cols-[1fr_2fr_auto_auto_auto]">
            <input name="platform" defaultValue={item.platform} className={inputClass} />
            <input name="url" defaultValue={item.url} className={inputClass} />
            <label className="flex items-center gap-2 text-sm text-fg-muted">
              <input type="checkbox" name="enabled" defaultChecked={item.enabled} /> On
            </label>
            <input
              name="displayOrder"
              type="number"
              defaultValue={item.displayOrder}
              title="Order"
              className="w-16 rounded-lg border border-line bg-bg px-2 py-1 text-sm"
            />
            <input type="hidden" name="label" value={item.label} />
            <div className="flex items-center gap-2">
              <SubmitButton label="Save" />
              <DeleteButton action={deleteSocialLink.bind(null, item._id)} />
            </div>
          </form>
        ))}
        {items.length === 0 && <p className="text-sm text-fg-muted">No social links yet.</p>}
      </div>
    </div>
  );
}
