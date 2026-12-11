import Image from "next/image";
import type { Product } from "@/lib/products";

const TINTS: Record<string, string> = {
  Coffee: "bg-amber-100",
  Tea: "bg-lime-100",
  Bakery: "bg-orange-100",
  Beans: "bg-stone-200",
};

const SIZES = {
  card: "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 480px) 50vw, 100vw",
  large: "(min-width: 768px) 50vw, 100vw",
  thumb: "96px",
};

// Shows the photo (image_url) when there is one, otherwise the emoji on a soft tinted square.
// Put `group` on a parent element to get the slow zoom on hover.
export default function ProductPicture({
  product,
  size = "card",
}: {
  product: Pick<Product, "name" | "emoji" | "image_url" | "category">;
  size?: "card" | "large" | "thumb";
}) {
  const box =
    size === "thumb"
      ? "h-20 w-20 shrink-0 rounded-2xl text-4xl"
      : `aspect-square w-full ${size === "large" ? "rounded-3xl text-9xl" : "rounded-2xl text-7xl"}`;
  const url = product.image_url;

  if (url) {
    const local = url.startsWith("/");
    return (
      <div className={`relative overflow-hidden bg-mist ${box}`}>
        {local ? (
          <Image
            src={url}
            alt={product.name}
            fill
            sizes={SIZES[size]}
            loading={size === "large" ? "eager" : undefined}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          // Remote photos from a database are not in next.config, so use a plain img.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
      </div>
    );
  }
  return (
    <div className={`flex items-center justify-center ${box} ${TINTS[product.category] ?? "bg-amber-50"}`}>
      <span role="img" aria-label={product.name}>
        {product.emoji}
      </span>
    </div>
  );
}
