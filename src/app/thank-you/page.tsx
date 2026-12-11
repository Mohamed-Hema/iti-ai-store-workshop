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
      <p className="animate-rise mt-3 text-lg text-muted [animation-delay:500ms]">
        We got your order and we are getting it ready.
      </p>
      {id && (
        <p className="animate-rise mt-5 inline-block rounded-2xl border border-line bg-mist px-5 py-3 [animation-delay:650ms]">
          Order reference: <strong className="font-mono">{id.slice(0, 8).toUpperCase()}</strong>
        </p>
      )}
    </>
  );
}

function SuccessMark() {
  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center" aria-hidden="true">
      <span className="animate-ring absolute inset-0 rounded-full bg-accent/30" />
      <span className="animate-pop flex h-28 w-28 items-center justify-center rounded-full bg-accent text-white shadow-lift">
        <svg viewBox="0 0 52 52" className="h-14 w-14" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M14 27l8 8 16-17"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1}
            className="animate-draw"
          />
        </svg>
      </span>
    </div>
  );
}

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-16 sm:py-20">
      <div className="card animate-rise px-6 py-12 text-center sm:px-10">
      <SuccessMark />
      <h1 className="animate-rise mt-8 text-4xl font-semibold tracking-tight [animation-delay:350ms]">
        Thank you for your order!
      </h1>
      <Suspense fallback={null}>
        <Confirmation searchParams={searchParams} />
      </Suspense>
      <Link href="/" className="press btn btn-primary animate-rise mx-auto mt-10 flex w-fit [animation-delay:800ms]">
        Back to the menu
      </Link>
    </div>
    </main>
  );
}
