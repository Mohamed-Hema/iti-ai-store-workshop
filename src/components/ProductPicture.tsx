import type { Product } from "@/lib/products";

const TINTS: Record<string, string> = {
  Coffee: "bg-amber-100",
  Tea: "bg-lime-100",
  Bakery: "bg-orange-100",
  Beans: "bg-stone-200",
};

export default function ProductPicture({
  product,
  size = "card",
}: {
  product: Pick<Product, "name" | "emoji" | "image_url" | "category">;
  size?: "card" | "large" | "thumb";
}) {
  const box =
    size === "thumb"
      ? "h-16 w-16 rounded-xl text-3xl"
      : "aspect-square w-full rounded-2xl " + (size === "large" ? "text-9xl" : "text-7xl");
  if (product.image_url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={product.image_url}
        alt={product.name}
        className={`${box} object-cover`}
      />
    );
  }
  return (
    <div
      className={`${box} flex items-center justify-center ${TINTS[product.category] ?? "bg-amber-50"}`}
    >
      <span role="img" aria-label={product.name}>
        {product.emoji}
      </span>
    </div>
  );
}
