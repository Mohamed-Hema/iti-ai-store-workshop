import Link from "next/link";
import ProductPicture from "@/components/ProductPicture";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <li>
      <Link
        href={`/products/${product.slug}`}
        className="flex h-full flex-col gap-3 rounded-3xl border border-line bg-paper p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        <ProductPicture product={product} />
        <div className="flex flex-1 flex-col gap-1 px-1 pb-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-roast">
            {product.category}
          </span>
          <h3 className="font-display text-lg font-bold">{product.name}</h3>
          <p className="flex-1 text-sm text-roast">{product.description}</p>
          <p className="mt-1 font-bold text-caramel">{formatPrice(product.price)}</p>
        </div>
      </Link>
    </li>
  );
}
