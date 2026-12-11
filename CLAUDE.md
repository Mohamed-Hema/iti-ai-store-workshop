@AGENTS.md

# Bean & Byte: project rules

A small coffee-shop store ("Bean & Byte"), built from Google Stitch designs.

- Read `docs/PRD.md` and look at the screenshots in `docs/design/` BEFORE building anything.
- Keep it simple. Build what the PRD says, nothing more.

## Stack
- Next.js (App Router, `src/`, alias `@/*`), TypeScript, Tailwind CSS v4 (Tailwind classes only, no CSS libraries).
- Supabase via `@supabase/supabase-js`. Animation: `gsap` (+ ScrollTrigger) is the one allowed animation library, used only in `src/lib/gsap.ts`, `HeroScene.tsx` and `RoasteryStory.tsx`. No other new dependencies without asking.
- `cacheComponents` is ON: anything uncached (Supabase queries, `params`, `searchParams`) must be inside `<Suspense>`, and data components should call `await connection()` from `next/server` first so products are fresh on every request.

## Folder layout
- `src/app/`: routes. `src/components/`: UI. `src/lib/`: `supabase.ts`, `products.ts`. `src/data/products.ts`: local fallback products.
- `supabase/schema.sql`: tables, RLS and seed data (run once in the Supabase SQL Editor).

## Spec
- Prices are whole Egyptian pounds, shown like "85 EGP" (use `formatPrice`).
- Env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Never put secret keys (service_role) in client code.
- Tables: `products(id, slug, name, description, price, category, emoji, image_url, created_at)` and `orders(id uuid, customer_name, email, phone, address, items jsonb, total, created_at)`. RLS: anyone can read products and insert orders, nothing else.
- Routes: `/` hero + product grid, `/products/[slug]`, `/cart`, `/checkout`, `/thank-you?order=<id>`. Header on every page with logo and cart count.
- Cart lives in the browser (localStorage key `bean-byte-cart`). No payments, no login, no admin, no stock.
- Product picture: show `image_url` if set (local photos in `public/images/<slug>.webp`, shown with `next/image`), otherwise the emoji large on a soft tinted square.
- Look: warm cream and white surfaces, real coffee photos, one warm accent colour (burnt orange), rounded cards, soft shadows, a 3D/immersive feel. Scroll animation is welcome (scroll-driven hero, fade-up cards, hover tilt) but content must stay readable without it, and switch it all off under `prefers-reduced-motion`.
- Orders: generate the id with `crypto.randomUUID()` on the client, send it in the insert, and call `.insert()` WITHOUT `.select()` (RLS gives no select on orders).
