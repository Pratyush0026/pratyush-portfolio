import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Certification from "@/models/Certification";
import { upsertCertification } from "@/lib/actions/recognition";
import { AdminHeader, SubmitButton, inputClass, labelClass } from "@/components/admin/ui";
import { ImageUploadField } from "@/components/admin/image-upload-field";

export default async function EditCertificationPage({ params }: { params: { id: string } }) {
  await connectDB();
  const item = await Certification.findById(params.id).lean<{
    _id: string;
    name: string;
    issuer: string;
    date?: string;
    credentialId?: string;
    credentialUrl?: string;
    image?: string;
    displayOrder: number;
  }>();
  if (!item) notFound();

  return (
    <div>
      <AdminHeader title={`Edit — ${item.name}`} />
      <form action={upsertCertification.bind(null, params.id)} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Name</label>
            <input name="name" defaultValue={item.name} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Issuer</label>
            <input name="issuer" defaultValue={item.issuer} required className={inputClass} />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Date</label>
            <input name="date" defaultValue={item.date} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Credential ID</label>
            <input name="credentialId" defaultValue={item.credentialId} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Credential URL</label>
            <input name="credentialUrl" defaultValue={item.credentialUrl} className={inputClass} />
          </div>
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
