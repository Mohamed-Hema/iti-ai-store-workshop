"use client";

import Link from "next/link";
import { TrashIcon } from "@/components/Icons";
import ProductPicture from "@/components/ProductPicture";
import { MAX_QUANTITY, cartTotal, removeFromCart, setQuantity, useCart, useHydrated } from "@/lib/cart";
import { formatPrice } from "@/lib/products";

export default function CartView() {
  const items = useCart();
  const hydrated = useHydrated();

  if (!hydrated) {
    return <p role="status" className="text-muted">Loading your cart…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="card animate-rise p-10 text-center">
        <p className="animate-float text-6xl" aria-hidden="true">
          🫙
        </p>
        <p className="mt-4 text-xl font-semibold">Your cart is empty.</p>
        <p className="mt-1 text-muted">Pick something tasty from the menu.</p>
        <Link href="/" className="press btn btn-primary mt-6">
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.slug} className="card animate-rise flex flex-wrap items-center gap-4 p-3 pr-4">
            <ProductPicture product={{ ...item, category: "" }} size="thumb" />
            <div className="min-w-32 flex-1">
              <Link href={`/products/${item.slug}`} className="font-semibold tracking-tight hover:text-accent">
                {item.name}
              </Link>
              <p className="text-sm text-muted">{formatPrice(item.price)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.name}`}
                className="press stepper"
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
                className="press stepper"
                disabled={item.quantity >= MAX_QUANTITY}
                onClick={() => setQuantity(item.slug, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <p className="w-24 text-right font-semibold">{formatPrice(item.price * item.quantity)}</p>
            <button
              type="button"
              onClick={() => removeFromCart(item.slug)}
              aria-label={`Remove ${item.name} from cart`}
              className="press inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted hover:text-accent"
            >
              <TrashIcon className="h-4 w-4" />
              Remove
            </button>
          </li>
        ))}
      </ul>
      <aside className="card h-fit p-6 lg:sticky lg:top-24">
        <h2 className="text-xl font-semibold tracking-tight">Order total</h2>
        <p className="mt-2 text-4xl font-semibold text-accent">{formatPrice(cartTotal(items))}</p>
        <Link
          href="/checkout"
          className="press btn btn-primary mt-5 w-full text-lg"
        >
          Checkout
        </Link>
      </aside>
    </div>
  );
}
