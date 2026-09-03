import { connectDB } from "@/lib/db";
import ContactMessage from "@/models/ContactMessage";
import { deleteMessage, markMessageRead } from "@/lib/actions/settings";
import { AdminHeader, DeleteButton } from "@/components/admin/ui";
import { cn } from "@/lib/utils";

export default async function AdminMessagesPage() {
  await connectDB();
  const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean<
    { _id: string; name: string; email: string; subject?: string; message: string; read: boolean; createdAt: Date }[]
  >();

  return (
    <div>
      <AdminHeader title="Messages" description="Submissions from your contact form." />

      <div className="space-y-3">
        {messages.map((m) => (
          <div
            key={m._id}
            className={cn(
              "rounded-xl border p-4",
              m.read ? "border-line" : "border-brass/40 bg-brass/5"
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-fg">
                  {m.name} <span className="text-fg-muted">· {m.email}</span>
                </p>
                {m.subject && <p className="text-xs text-fg-muted">{m.subject}</p>}
              </div>
              <p className="shrink-0 text-xs text-fg-muted">
                {new Date(m.createdAt).toLocaleDateString()}
              </p>
            </div>
            <p className="mt-3 text-sm text-fg-muted">{m.message}</p>
            <div className="mt-3 flex items-center gap-2">
              {!m.read && (
                <form action={markMessageRead.bind(null, m._id)}>
                  <button className="focus-ring rounded-full border border-line px-3 py-1.5 text-xs hover:border-brass hover:text-brass">
                    Mark as read
                  </button>
                </form>
              )}
              <DeleteButton action={deleteMessage.bind(null, m._id)} />
            </div>
          </div>
        ))}
        {messages.length === 0 && <p className="text-sm text-fg-muted">No messages yet.</p>}
      </div>
    </div>
  );
}
