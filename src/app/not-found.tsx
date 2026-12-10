import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center">
      <p className="text-6xl" aria-hidden="true">
        🫗
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-roast">We could not find what you were looking for. Maybe it sold out.</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-caramel px-6 py-3 font-bold text-white hover:bg-caramel-dark"
      >
        Back to the menu
      </Link>
    </main>
  );
}
