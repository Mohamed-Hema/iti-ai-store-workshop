"use client";

import Link from "next/link";
import ProductPicture from "@/components/ProductPicture";
import { MAX_QUANTITY, cartTotal, removeFromCart, setQuantity, useCart, useHydrated } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export default function CartView() {
  const items = useCart();
  const hydrated = useHydrated();

  if (!hydrated) {
    return <p role="status" className="text-roast">Loading your cart…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-line bg-paper p-8 text-center">
        <p className="text-5xl" aria-hidden="true">
          🫙
        </p>
        <p className="mt-3 text-lg font-semibold">Your cart is empty.</p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-caramel px-6 py-2.5 font-bold text-white hover:bg-caramel-dark"
        >
          Browse the menu
        </Link>
      </div>
    );
  }

  const stepper =
    "h-9 w-9 rounded-full border border-line bg-cream font-bold hover:border-roast disabled:opacity-40";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item.slug}
            className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-paper p-3"
          >
            <ProductPicture product={{ ...item, category: "" }} size="thumb" />
            <div className="min-w-32 flex-1">
              <Link href={`/products/${item.slug}`} className="font-display font-bold hover:underline">
                {item.name}
              </Link>
              <p className="text-sm text-roast">{formatPrice(item.price)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.name}`}
                className={stepper}
                disabled={item.quantity <= 1}
                onClick={() => setQuantity(item.slug, item.quantity - 1)}
              >
                −
              </button>
              <span className="w-6 text-center font-bold" aria-label={`Quantity ${item.quantity}`}>
                {item.quantity}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.name}`}
                className={stepper}
                disabled={item.quantity >= MAX_QUANTITY}
                onClick={() => setQuantity(item.slug, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <p className="w-20 text-right font-bold">{formatPrice(item.price * item.quantity)}</p>
            <button
              type="button"
              onClick={() => removeFromCart(item.slug)}
              aria-label={`Remove ${item.name} from cart`}
              className="rounded-full px-3 py-1.5 text-sm font-semibold text-roast underline hover:text-espresso"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <aside className="h-fit rounded-3xl border border-line bg-paper p-5">
        <h2 className="font-display text-xl font-bold">Order total</h2>
        <p className="mt-2 text-3xl font-bold text-caramel">{formatPrice(cartTotal(items))}</p>
        <Link
          href="/checkout"
          className="mt-4 block rounded-full bg-caramel px-6 py-3 text-center text-lg font-bold text-white hover:bg-caramel-dark"
        >
          Checkout
        </Link>
      </aside>
    </div>
  );
}
