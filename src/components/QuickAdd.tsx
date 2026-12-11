"use client";

import { useEffect, useState } from "react";
import { CheckIcon, PlusIcon } from "@/components/Icons";
import { addToCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

// Small "Add" button on a product card: adds one item and shows a short confirmation.
export default function QuickAdd({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <button
      type="button"
      aria-label={`Add ${product.name} to cart`}
      onClick={() => {
        addToCart(
          {
            slug: product.slug,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            image_url: product.image_url,
          },
          1,
        );
        setAdded(true);
      }}
      className={`press btn min-h-11 px-4 text-sm ${added ? "bg-ink text-white" : "btn-primary"}`}
    >
      {added ? <CheckIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />}
      <span aria-live="polite">{added ? "Added" : "Add"}</span>
    </button>
  );
}
