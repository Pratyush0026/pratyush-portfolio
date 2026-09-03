"use client";

export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
      <p className="eyebrow mb-3">Something went wrong</p>
      <h1 className="font-display text-2xl font-medium">Couldn&apos;t load this page</h1>
      <p className="mt-2 max-w-md text-sm text-fg-muted">
        This is usually a transient database connection issue. Try again in a moment.
      </p>
      <button
        onClick={() => reset()}
        className="focus-ring mt-5 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg hover:opacity-85"
      >
        Try again
      </button>
    </div>
  );
}
