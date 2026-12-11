"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import type { Product } from "@/lib/products";

export default function ProductGrid({ products }: { products: Product[] }) {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const shown = category === "All" ? products : products.filter((p) => p.category === category);

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={c === category}
            onClick={() => setCategory(c)}
            className={`press min-h-11 shrink-0 rounded-full border px-5 text-sm font-bold ${
              c === category
                ? "border-accent bg-accent text-white shadow-soft"
                : "border-line bg-white text-muted hover:bg-mist hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      {/* key={category} remounts the grid so the cards fade up again after each filter change */}
      <ul key={category} className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 4) * 90}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
