import { fallbackProducts } from "@/data/products";
import { getSupabase } from "@/lib/supabase";

export type Product = {
  id: number;
  slug: string;
  name: string;
  description: string;
  price: number; // whole Egyptian pounds
  category: string;
  emoji: string;
  image_url: string | null;
};

const COLUMNS = "id, slug, name, description, price, category, emoji, image_url";

// "85 EGP"
export function formatPrice(price: number): string {
  return `${price} EGP`;
}

// `demo` is true when Supabase is not connected (or failed) and local data is used.
export async function getProducts(): Promise<{ products: Product[]; demo: boolean }> {
  const supabase = getSupabase();
  if (!supabase) return { products: fallbackProducts, demo: true };
  try {
    const { data, error } = await supabase
      .from("products")
      .select(COLUMNS)
      .order("id", { ascending: true });
    if (error || !data) return { products: fallbackProducts, demo: true };
    return { products: data as Product[], demo: false };
  } catch {
    return { products: fallbackProducts, demo: true };
  }
}

export async function getProductBySlug(
  slug: string,
): Promise<{ product: Product | null; demo: boolean }> {
  const supabase = getSupabase();
  const local = fallbackProducts.find((p) => p.slug === slug) ?? null;
  if (!supabase) return { product: local, demo: true };
  try {
    const { data, error } = await supabase
      .from("products")
      .select(COLUMNS)
      .eq("slug", slug)
      .maybeSingle();
    if (error) return { product: local, demo: true };
    return { product: (data as Product | null) ?? null, demo: false };
  } catch {
    return { product: local, demo: true };
  }
}
