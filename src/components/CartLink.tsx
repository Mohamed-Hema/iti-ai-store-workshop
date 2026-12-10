"use client";

import Link from "next/link";
import { cartCount, useCart, useHydrated } from "@/lib/cart";

export default function CartLink() {
  const count = cartCount(useCart());
  const hydrated = useHydrated();
  return (
    <Link
      href="/cart"
      aria-label={hydrated ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}
      className="inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2 text-sm font-semibold text-cream hover:bg-roast"
    >
      <span aria-hidden="true">🛒</span>
      Cart
      {hydrated && (
        <span className="min-w-6 rounded-full bg-cream px-2 text-center text-espresso">
          {count}
        </span>
      )}
    </Link>
  );
}
