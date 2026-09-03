import Link from "next/link";
import Image from "next/image";
import { connectDB } from "@/lib/db";
import Certification from "@/models/Certification";
import { upsertCertification, deleteCertification } from "@/lib/actions/recognition";
import { AdminHeader, SubmitButton, DeleteButton, inputClass, labelClass } from "@/components/admin/ui";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { BadgeCheck } from "lucide-react";

export default async function AdminCertificationsPage() {
  await connectDB();
  const items = await Certification.find().sort({ displayOrder: 1 }).lean<
    { _id: string; name: string; issuer: string; image?: string }[]
  >();

  return (
    <div>
      <AdminHeader
        title="Certifications"
        description="Upload a certificate image from /admin, or paste an image URL for now. Shows in the Achievements & Certifications gallery on your homepage."
      />

      <form action={upsertCertification.bind(null, null)} className="space-y-4 rounded-xl border border-line p-5">
        <p className="eyebrow">Add new certification</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Name</label>
            <input name="name" required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Issuer</label>
            <input name="issuer" required className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Date</label>
            <input name="date" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Credential ID</label>
            <input name="credentialId" className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Credential URL</label>
            <input name="credentialUrl" className={inputClass} />
          </div>
        </div>
        <ImageUploadField name="image" label="Certificate image" />
        <div className="flex items-center gap-2">
          <label className="text-sm text-fg-muted">Order</label>
          <input name="displayOrder" type="number" defaultValue={items.length} className="w-20 rounded-lg border border-line bg-bg px-2 py-1 text-sm" />
        </div>
        <SubmitButton label="Add certification" />
      </form>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div key={item._id} className="flex items-center gap-4 rounded-xl border border-line p-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-bg-alt">
              {item.image ? (
                <Image src={item.image} alt={item.name} width={56} height={56} className="h-full w-full object-cover" />
              ) : (
                <BadgeCheck size={20} className="text-fg-muted/40" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-fg">{item.name}</p>
              <p className="text-xs text-fg-muted">{item.issuer}</p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={`/admin/certifications/${item._id}/edit`}
                className="focus-ring rounded-full border border-line px-3 py-1.5 text-xs hover:border-brass hover:text-brass"
              >
                Edit
              </Link>
              <DeleteButton action={deleteCertification.bind(null, item._id)} />
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-sm text-fg-muted">No certifications yet.</p>}
      </div>
    </div>
  );
}
