"use client";

import { useState } from "react";
import Link from "next/link";
import { MAX_QUANTITY, addToCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

export default function AddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function add() {
    addToCart(
      {
        slug: product.slug,
        name: product.name,
        price: product.price,
        emoji: product.emoji,
        image_url: product.image_url,
      },
      quantity,
    );
    setAdded(true);
  }

  const stepper =
    "h-11 w-11 rounded-full border border-line bg-paper text-xl font-bold hover:border-roast disabled:opacity-40";

  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center gap-3">
        <span id="qty-label" className="font-semibold">
          Quantity
        </span>
        <button
          type="button"
          aria-label="Decrease quantity"
          className={stepper}
          disabled={quantity <= 1}
          onClick={() => setQuantity((q) => q - 1)}
        >
          −
        </button>
        <output aria-labelledby="qty-label" className="w-8 text-center text-lg font-bold">
          {quantity}
        </output>
        <button
          type="button"
          aria-label="Increase quantity"
          className={stepper}
          disabled={quantity >= MAX_QUANTITY}
          onClick={() => setQuantity((q) => q + 1)}
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={add}
        className="w-full rounded-full bg-caramel px-6 py-3 text-lg font-bold text-white hover:bg-caramel-dark sm:w-auto"
      >
        Add to cart
      </button>
      <p role="status" className="min-h-6 text-sm font-semibold text-roast">
        {added && (
          <>
            Added to your cart.{" "}
            <Link href="/cart" className="underline">
              View cart
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
