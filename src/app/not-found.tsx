import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-content flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-sm text-brass">404</p>
      <h1 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
        Looks like this page got lost in production.
      </h1>
      <p className="mt-3 max-w-md text-fg-muted">
        The page you&apos;re looking for doesn&apos;t exist, or it moved somewhere else.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="focus-ring rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg hover:opacity-85"
        >
          Return home
        </Link>
        <Link
          href="/#projects"
          className="focus-ring rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-brass hover:text-brass"
        >
          View projects
        </Link>
        <Link
          href="/#contact"
          className="focus-ring rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-brass hover:text-brass"
        >
          Contact me
        </Link>
      </div>
    </div>
  );
}
