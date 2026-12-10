import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Thank you" };

async function Confirmation({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { order } = await searchParams;
  const id = Array.isArray(order) ? order[0] : order;
  return (
    <>
      <p className="mt-3 text-lg text-roast">
        We got your order and we are getting it ready.
      </p>
      {id && (
        <p className="mt-4 inline-block rounded-xl border border-line bg-paper px-4 py-2">
          Order reference: <strong className="font-mono">{id.slice(0, 8).toUpperCase()}</strong>
        </p>
      )}
    </>
  );
}

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-16 text-center">
      <p className="text-6xl" aria-hidden="true">
        🎉
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold">Thank you for your order!</h1>
      <Suspense fallback={null}>
        <Confirmation searchParams={searchParams} />
      </Suspense>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-caramel px-6 py-3 font-bold text-white hover:bg-caramel-dark"
      >
        Back to the menu
      </Link>
    </main>
  );
}
