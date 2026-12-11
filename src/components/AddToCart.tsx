"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckIcon } from "@/components/Icons";
import { MAX_QUANTITY, addToCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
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

  return (
    <div className="mt-8 space-y-5">
      <div className="flex items-center gap-3">
        <span id="qty-label" className="font-bold">
          Quantity
        </span>
        <button
          type="button"
          aria-label="Decrease quantity"
          className="press stepper"
          disabled={quantity <= 1}
          onClick={() => setQuantity((q) => q - 1)}
        >
          −
        </button>
        <output aria-labelledby="qty-label" className="w-8 text-center text-lg font-semibold">
          {quantity}
        </output>
        <button
          type="button"
          aria-label="Increase quantity"
          className="press stepper"
          disabled={quantity >= MAX_QUANTITY}
          onClick={() => setQuantity((q) => q + 1)}
        >
          +
        </button>
      </div>
      <button type="button" onClick={add} className="press btn btn-primary w-full text-lg sm:w-auto">
        {added ? <CheckIcon className="h-5 w-5" /> : null}
        Add to cart — {formatPrice(product.price * quantity)}
      </button>
      <p role="status" className="min-h-6 text-sm font-semibold text-muted">
        {added && (
          <>
            Added to your cart.{" "}
            <Link href="/cart" className="font-bold text-accent underline underline-offset-4">
              View cart
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
