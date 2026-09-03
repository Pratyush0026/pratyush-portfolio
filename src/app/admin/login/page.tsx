"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg-alt">
          <Loader2 className="animate-spin text-fg-muted" size={20} />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const toastId = toast.loading("Verifying credentials...", {
      description: "Authenticating admin session...",
    });

    const form = new FormData(e.currentTarget);
    const res = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password.");
      toast.error("Access Denied 🔐", {
        id: toastId,
        description: "Invalid admin email or password.",
      });
      return;
    }

    toast.success("Welcome back, Admin! 👋", {
      id: toastId,
      description: "Redirecting to your dashboard...",
      duration: 3000,
    });

    router.push(searchParams.get("callbackUrl") || "/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg-alt px-6">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-bg p-8">
        <p className="eyebrow mb-2">Admin</p>
        <h1 className="font-display text-2xl font-medium">Sign in</h1>
        <p className="mt-1 text-sm text-fg-muted">Manage your portfolio content.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-fg-muted">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="focus-ring w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-fg-muted">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="focus-ring w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm outline-none"
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="focus-ring flex w-full items-center justify-center gap-2 rounded-full bg-fg px-4 py-2.5 text-sm font-medium text-bg hover:opacity-85 disabled:opacity-50"
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
