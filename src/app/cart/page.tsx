import type { Metadata } from "next";
import Link from "next/link";
import CartView from "@/components/CartView";

export const metadata: Metadata = { title: "Your cart" };

export default function CartPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
      <Link href="/#menu" className="press mb-2 flex w-fit min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-ink"><span aria-hidden="true">←</span> Continue shopping</Link>
      <h1 className="mb-8 text-4xl font-semibold">Your cart</h1>
      <CartView />
    </main>
  );
}
