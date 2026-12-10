import { Suspense } from "react";
import { connection } from "next/server";
import DemoBanner from "@/components/DemoBanner";
import ProductGrid from "@/components/ProductGrid";
import { getProducts } from "@/lib/products";

async function Catalog() {
  await connection(); // fresh products on every request
  const { products, demo } = await getProducts();
  return (
    <>
      {demo && <DemoBanner />}
      <ProductGrid products={products} />
    </>
  );
}

function CatalogSkeleton() {
  return (
    <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" aria-label="Loading products">
      {Array.from({ length: 8 }, (_, i) => (
        <li key={i} className="aspect-[3/4] animate-pulse rounded-3xl bg-line/60" />
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <section className="mb-10 rounded-3xl bg-espresso px-6 py-12 text-cream sm:px-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-200">Small batch · Cairo</p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">Coffee worth a second cup.</h1>
        <p className="mt-3 max-w-xl text-lg text-amber-50/90">
          Espresso, lattes, fresh pastries and our house beans. Order online and we will bring it to your door.
        </p>
        <a
          href="#menu"
          className="mt-6 inline-block rounded-full bg-caramel px-6 py-3 font-bold text-white hover:bg-caramel-dark"
        >
          See the menu
        </a>
      </section>
      <section id="menu" aria-labelledby="menu-heading" className="scroll-mt-20">
        <h2 id="menu-heading" className="mb-4 font-display text-2xl font-bold">
          Our menu
        </h2>
        <Suspense fallback={<CatalogSkeleton />}>
          <Catalog />
        </Suspense>
      </section>
    </main>
  );
}
