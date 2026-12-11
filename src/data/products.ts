import type { Product } from "@/lib/products";

// Local fallback so the site still works if Supabase is not connected.
// Keep in sync with supabase/schema.sql.
export const fallbackProducts: Product[] = [
  { id: 1, slug: "espresso", name: "Espresso", description: "A short, strong shot with a thick golden crema.", price: 45, category: "Coffee", emoji: "☕", image_url: "/images/espresso.webp" },
  { id: 2, slug: "flat-white", name: "Flat White", description: "Silky steamed milk over a double espresso.", price: 75, category: "Coffee", emoji: "🥛", image_url: "/images/flat-white.webp" },
  { id: 3, slug: "iced-latte", name: "Iced Latte", description: "Cold milk, ice and espresso. Smooth and refreshing.", price: 85, category: "Coffee", emoji: "🧊", image_url: "/images/iced-latte.webp" },
  { id: 4, slug: "spanish-latte", name: "Spanish Latte", description: "Espresso and milk sweetened with condensed milk.", price: 95, category: "Coffee", emoji: "🍯", image_url: "/images/spanish-latte.webp" },
  { id: 5, slug: "matcha-latte", name: "Matcha Latte", description: "Ceremonial-style matcha whisked with warm milk.", price: 110, category: "Tea", emoji: "🍵", image_url: "/images/matcha-latte.webp" },
  { id: 6, slug: "butter-croissant", name: "Butter Croissant", description: "Flaky, golden and baked fresh every morning.", price: 60, category: "Bakery", emoji: "🥐", image_url: "/images/butter-croissant.webp" },
  { id: 7, slug: "chocolate-cookie", name: "Chocolate Cookie", description: "Soft in the middle, packed with dark chocolate chunks.", price: 40, category: "Bakery", emoji: "🍪", image_url: "/images/chocolate-cookie.webp" },
  { id: 8, slug: "house-beans", name: "House Beans 250g", description: "Our signature medium roast, whole beans, 250g bag.", price: 320, category: "Beans", emoji: "🫘", image_url: "/images/house-beans.webp" },
];
