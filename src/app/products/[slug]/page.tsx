import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import AddToCart from "@/components/AddToCart";
import DemoBanner from "@/components/DemoBanner";
import ProductPicture from "@/components/ProductPicture";
import Tilt from "@/components/Tilt";
import { formatPrice, getProductBySlug } from "@/lib/products";

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  await connection(); // fresh data on every request
  const { slug } = await params;
  const { product, demo } = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      {demo && <DemoBanner />}
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-12">
        <div className="group animate-fade rounded-3xl" style={{ perspective: "1000px" }}>
          <Tilt max={5} className="shadow-lift !rounded-3xl">
          <ProductPicture product={product} size="large" />
          </Tilt>
        </div>
        <div className="animate-rise md:pt-4">
          <p className="text-xs font-bold uppercase tracking-widest text-accent">{product.category}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-3 text-3xl font-semibold">{formatPrice(product.price)}</p>
          <p className="mt-5 text-lg leading-relaxed text-muted">{product.description}</p>
          <AddToCart product={product} />
        </div>
      </div>
    </>
  );
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
      <Link
        href="/"
        className="press mb-6 flex w-fit min-h-11 items-center gap-2 rounded-full text-sm font-bold text-muted hover:text-ink"
      >
        <span aria-hidden="true">←</span> Back to the menu
      </Link>
      <Suspense fallback={<p role="status" className="text-muted">Loading product...</p>}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}
