"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/lib/products";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const shown = category === "All" ? products : products.filter((p) => p.category === category);

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="mb-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === category}
            onClick={() => setCategory(c)}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${
              c === category
                ? "border-espresso bg-espresso text-cream"
                : "border-line bg-paper hover:border-roast"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </ul>
    </div>
  );
}
