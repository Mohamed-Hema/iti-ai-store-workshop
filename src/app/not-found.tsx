import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="animate-pop text-7xl" aria-hidden="true">
        🫗
      </p>
      <h1 className="animate-rise mt-6 text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="animate-rise mt-3 text-muted [animation-delay:100ms]">
        We could not find what you were looking for. Maybe it sold out.
      </p>
      <Link href="/" className="press btn btn-primary mt-8">
        Back to the menu
      </Link>
    </main>
  );
}
