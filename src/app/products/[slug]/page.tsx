import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import AddToCart from "@/components/AddToCart";
import DemoBanner from "@/components/DemoBanner";
import ProductPicture from "@/components/ProductPicture";
import { formatPrice, getProductBySlug } from "@/lib/products";

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  await connection(); // fresh data on every request
  const { slug } = await params;
  const { product, demo } = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      {demo && <DemoBanner />}
      <div className="grid gap-8 md:grid-cols-2">
        <ProductPicture product={product} size="large" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-roast">{product.category}</p>
          <h1 className="mt-1 font-display text-3xl font-bold sm:text-4xl">{product.name}</h1>
          <p className="mt-2 text-2xl font-bold text-caramel">{formatPrice(product.price)}</p>
          <p className="mt-4 text-lg text-roast">{product.description}</p>
          <AddToCart product={product} />
        </div>
      </div>
    </>
  );
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8">
      <Link href="/" className="mb-6 inline-block rounded-md font-semibold text-roast hover:underline">
        ← Back to the menu
      </Link>
      <Suspense fallback={<p className="text-roast">Loading product...</p>}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}
