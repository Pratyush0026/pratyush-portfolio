import { connectDB } from "@/lib/db";
import Profile from "@/models/Profile";
import { updateProfile } from "@/lib/actions/settings";
import { AdminHeader, SubmitButton, inputClass, labelClass } from "@/components/admin/ui";

export default async function AdminProfilePage() {
  await connectDB();
  const profile = await Profile.findOne().lean<{
    name: string;
    headline: string;
    positioningStatement?: string;
    bio?: string;
    journey?: string;
    currentFocus?: string;
    philosophy?: string;
    location?: string;
    email: string;
    phone?: string;
    profileImage?: string;
    resumeUrl?: string;
    availability?: string;
    availabilityMessage?: string;
    yearsOfExperience?: number;
    metrics?: { label: string; value: string }[];
  }>();

  const metricLabels = profile?.metrics?.map((m) => m.label).join(", ") ?? "";
  const metricValues = profile?.metrics?.map((m) => m.value).join(", ") ?? "";

  return (
    <div>
      <AdminHeader
        title="Profile"
        description="This powers your hero, about, and footer sections. Uploading images comes soon — paste a URL for now, or use the upload endpoint once storage is configured."
      />

      <form action={updateProfile} className="space-y-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Name</label>
            <input name="name" defaultValue={profile?.name} required className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input name="email" type="email" defaultValue={profile?.email} required className={inputClass} />
          </div>
        </div>

        <div>
          <label className={labelClass}>Headline</label>
          <input name="headline" defaultValue={profile?.headline} required className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Positioning statement</label>
          <textarea
            name="positioningStatement"
            defaultValue={profile?.positioningStatement}
            rows={2}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Bio</label>
          <textarea name="bio" defaultValue={profile?.bio} rows={3} className={inputClass} />
        </div>

        <div>
          <label className={labelClass}>Journey (About section)</label>
          <textarea name="journey" defaultValue={profile?.journey} rows={4} className={inputClass} />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Current focus</label>
            <textarea name="currentFocus" defaultValue={profile?.currentFocus} rows={3} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Philosophy / how I work</label>
            <textarea name="philosophy" defaultValue={profile?.philosophy} rows={3} className={inputClass} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Location</label>
            <input name="location" defaultValue={profile?.location} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Phone</label>
            <input name="phone" defaultValue={profile?.phone} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Years of experience</label>
            <input
              name="yearsOfExperience"
              type="number"
              defaultValue={profile?.yearsOfExperience}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Profile image URL</label>
            <input name="profileImage" defaultValue={profile?.profileImage} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Resume URL</label>
            <input name="resumeUrl" defaultValue={profile?.resumeUrl} className={inputClass} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Availability</label>
            <select name="availability" defaultValue={profile?.availability ?? "open"} className={inputClass}>
              <option value="open">Open to opportunities</option>
              <option value="selective">Selectively considering</option>
              <option value="closed">Not currently looking</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Availability message</label>
            <input
              name="availabilityMessage"
              defaultValue={profile?.availabilityMessage}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Metric labels (comma separated)</label>
            <input name="metricLabels" defaultValue={metricLabels} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Metric values (comma separated, same order)</label>
            <input name="metricValues" defaultValue={metricValues} className={inputClass} />
          </div>
        </div>

        <SubmitButton />
      </form>
    </div>
  );
}
