import { Suspense } from "react";
import { connection } from "next/server";
import DemoBanner from "@/components/DemoBanner";
import HeroScene from "@/components/HeroScene";
import { FlameIcon, LeafIcon, TruckIcon } from "@/components/Icons";
import ProductGrid from "@/components/ProductGrid";
import Reveal from "@/components/Reveal";
import RoasteryStory from "@/components/RoasteryStory";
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
    <ul className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4" aria-label="Loading products">
      {Array.from({ length: 8 }, (_, i) => (
        <li key={i} className="aspect-[3/4] animate-shimmer rounded-[1.25rem] bg-mist" />
      ))}
    </ul>
  );
}

const ROW_ONE = ["Toasted daily in Zamalek", "Single origin Arabica"];
const ROW_TWO = ["Espresso", "Flat White", "Matcha", "French butter"];

function MarqueeRow({ words, reverse, tone }: { words: string[]; reverse?: boolean; tone: string }) {
  return (
    <div
      className={`marquee-track flex w-max whitespace-nowrap ${reverse ? "animate-marquee-rev" : "animate-marquee"} ${tone}`}
    >
      {[0, 1].map((n) => (
        <div key={n} className="flex shrink-0 items-center gap-8 pr-8">
          {[0, 1, 2].flatMap((k) =>
            words.map((w) => (
              <span key={`${k}-${w}`} className="flex items-center gap-8">
                {w}
                <span className="text-xs text-accent" aria-hidden="true">●</span>
              </span>
            )),
          )}
        </div>
      ))}
    </div>
  );
}

const FEATURES = [
  { icon: FlameIcon, title: "Roasted in small batches", text: "We roast every week, so your beans are never older than a few days." },
  { icon: LeafIcon, title: "Honest ingredients", text: "Real milk, real butter, real chocolate. Nothing you cannot pronounce." },
  { icon: TruckIcon, title: "At your door in Cairo", text: "Order online and we bring it fresh, hot or iced, right to you." },
];

export default function Home() {
  return (
    <main className="w-full">
      <HeroScene />

      {/* Marquee ribbon */}
      <div
        className="overflow-hidden border-y border-line bg-cream py-5 font-display text-2xl font-semibold uppercase tracking-tight sm:text-4xl"
        aria-hidden="true"
      >
        <MarqueeRow words={ROW_ONE} tone="text-muted" />
        <div className="mt-1" />
        <MarqueeRow words={ROW_TWO} reverse tone="text-accent" />
      </div>

      {/* Menu */}
      <section id="menu" aria-labelledby="menu-heading" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Freshly pulled, whisked or baked</p>
          <h2 id="menu-heading" className="mb-8 mt-2 text-3xl font-semibold sm:text-4xl">
            Order your cup
          </h2>
        </Reveal>
        <Suspense fallback={<CatalogSkeleton />}>
          <Catalog />
        </Suspense>
      </section>

      <RoasteryStory />

      {/* Why Bean & Byte */}
      <section id="why" aria-labelledby="why-heading" className="scroll-mt-20 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <Reveal>
            <h2 id="why-heading" className="max-w-xl text-3xl font-semibold sm:text-4xl">
              Why Bean &amp; Byte
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 120} className="card p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
