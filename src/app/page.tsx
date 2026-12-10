import { Suspense } from "react";
import { connection } from "next/server";
import { formatPrice, getProducts } from "@/lib/products";

// Connection check: loads products fresh on every request.
async function ConnectionCheck() {
  await connection(); // products must be fresh, never prerendered
  const { products, demo } = await getProducts();

  return (
    <>
      {demo && (
        <p className="mb-4 rounded-md bg-amber-100 px-3 py-2 text-sm text-amber-900">
          Demo data: Supabase not connected
        </p>
      )}
      <ul className="divide-y divide-zinc-200 rounded-md border border-zinc-200">
        {products.map((p) => (
          <li key={p.slug} className="flex items-center justify-between px-4 py-2">
            <span>
              <span aria-hidden="true">{p.emoji}</span> {p.name}
            </span>
            <span className="font-medium">{formatPrice(p.price)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-12">
      <h1 className="text-3xl font-bold">Bean &amp; Byte: starter project</h1>
      <p className="mt-3 text-zinc-600">
        This is the empty starter. Your job: turn your Stitch design into a real
        store. Follow <code className="rounded bg-zinc-100 px-1">docs/PRD.md</code>{" "}
        and ask your AI assistant to build it.
      </p>

      <h2 className="mt-8 mb-3 text-xl font-semibold">Connection check</h2>
      <p className="mb-3 text-sm text-zinc-600">
        These products are loaded from Supabase (or the local fallback).
      </p>
      <Suspense fallback={<p className="text-zinc-500">Loading products...</p>}>
        <ConnectionCheck />
      </Suspense>
    </main>
  );
}
