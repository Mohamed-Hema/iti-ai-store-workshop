"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { cartTotal, clearCart, useCart, useHydrated } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";

type Errors = Partial<Record<"name" | "email" | "phone" | "address", string>>;

const inputClass =
  "mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 aria-[invalid=true]:border-red-600";

function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
        {hint && <span className="font-normal text-roast"> ({hint})</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function CheckoutForm() {
  const router = useRouter();
  const items = useCart();
  const hydrated = useHydrated();
  const total = cartTotal(items);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const configured = isSupabaseConfigured();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const address = String(form.get("address") ?? "").trim();

    const found: Errors = {};
    if (name.length < 2) found.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.email = "Please enter a valid email address.";
    if (phone && !/^\+?[0-9 ()-]{7,20}$/.test(phone)) found.phone = "Please enter a valid phone number, or leave it empty.";
    if (address.length < 8) found.address = "Please enter your full delivery address.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    if (items.length === 0) return;

    const supabase = getSupabase();
    if (!supabase) {
      setFormError(
        "Supabase is not connected, so we cannot place your order. Add your keys to .env.local and restart the dev server.",
      );
      return;
    }

    setSubmitting(true);
    const id = crypto.randomUUID();
    const { error } = await supabase.from("orders").insert({
      id,
      customer_name: name,
      email,
      phone: phone || null,
      address,
      items: items.map((i) => ({ slug: i.slug, name: i.name, price: i.price, quantity: i.quantity })),
      total: cartTotal(items),
    });
    if (error) {
      setFormError(`Could not place your order: ${error.message}`);
      setSubmitting(false);
      return;
    }
    setDone(true);
    clearCart();
    router.push(`/thank-you?order=${id}`);
  }

  if (!hydrated) {
    return <p role="status" className="text-roast">Loading your cart…</p>;
  }

  if (done) {
    return <p role="status" className="text-lg font-semibold">Order placed. Taking you to the confirmation...</p>;
  }

  const notice = !configured && (
    <p role="status" className="mb-4 rounded-xl border border-amber-300 bg-amber-100 px-4 py-2 text-sm text-amber-900">
      Supabase is not connected, so orders cannot be placed yet. Add your keys to .env.local to enable checkout.
    </p>
  );

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-line bg-paper p-8 text-center">
        {notice}
        <p className="text-lg font-semibold">Your cart is empty, so there is nothing to check out.</p>
        <Link
          href="/"
          className="mt-4 inline-block rounded-full bg-caramel px-6 py-2.5 font-bold text-white hover:bg-caramel-dark"
        >
          Browse the menu
        </Link>
      </div>
    );
  }

  const aria = (id: keyof Errors) => ({
    "aria-invalid": errors[id] ? (true as const) : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
      <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-3xl border border-line bg-paper p-5">
        {notice}
        <Field id="name" label="Full name" error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" required className={inputClass} {...aria("name")} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} {...aria("email")} />
        </Field>
        <Field id="phone" label="Phone" hint="optional" error={errors.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} {...aria("phone")} />
        </Field>
        <Field id="address" label="Delivery address" error={errors.address}>
          <textarea id="address" name="address" rows={3} autoComplete="street-address" required className={inputClass} {...aria("address")} />
        </Field>
        {formError && (
          <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-2 font-semibold text-red-800">
            {formError}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-caramel px-6 py-3 text-lg font-bold text-white hover:bg-caramel-dark disabled:opacity-60"
        >
          {submitting ? "Placing order..." : `Place order (${formatPrice(total)})`}
        </button>
      </form>
      <aside className="h-fit rounded-3xl border border-line bg-paper p-5">
        <h2 className="font-display text-xl font-bold">Order summary</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {items.map((i) => (
            <li key={i.slug} className="flex justify-between gap-2">
              <span>
                {i.quantity} × {i.name}
              </span>
              <span className="font-semibold">{formatPrice(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex justify-between border-t border-line pt-3 text-lg font-bold">
          <span>Total</span>
          <span className="text-caramel">{formatPrice(total)}</span>
        </p>
      </aside>
    </div>
  );
}
