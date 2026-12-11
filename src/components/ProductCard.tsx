import Link from "next/link";
import ProductPicture from "@/components/ProductPicture";
import QuickAdd from "@/components/QuickAdd";
import Tilt from "@/components/Tilt";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Tilt>
      <article className="card group flex h-full flex-col gap-3 p-3">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`${product.name}, ${formatPrice(product.price)}`}
          className="flex flex-1 flex-col gap-3 rounded-2xl"
        >
          <ProductPicture product={product} />
          <div className="flex flex-1 flex-col gap-1 px-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted">{product.category}</span>
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="flex-1 text-sm leading-relaxed text-muted">{product.description}</p>
          </div>
        </Link>
        <div className="flex items-center justify-between gap-2 px-1 pb-1">
          <p className="font-semibold tabular-nums">{formatPrice(product.price)}</p>
          <QuickAdd product={product} />
        </div>
      </article>
    </Tilt>
  );
}
