import type { Metadata } from "next";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
      <h1 className="mb-8 text-4xl font-semibold tracking-tight">Checkout</h1>
      <CheckoutForm />
    </main>
  );
}
