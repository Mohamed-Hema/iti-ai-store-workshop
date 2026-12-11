<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project rules (for Codex and other agents)

These are the same rules as in `GEMINI.md` and `CLAUDE.md`. The Next.js notes above also apply.

**Bean & Byte: project rules** (example project; for your own store keep the technical rules and change the store details)

A small coffee-shop store ("Bean & Byte"), built from Google Stitch designs.

- Read `docs/PRD.md` and look at the screenshots in `docs/design/` BEFORE building anything.
- Keep it simple. Build what the PRD says, nothing more.

### Stack
- Next.js (App Router, `src/`, alias `@/*`), TypeScript, Tailwind CSS v4 (Tailwind classes only, no CSS libraries).
- Supabase via `@supabase/supabase-js`. No new dependencies without asking.
- `cacheComponents` is ON: anything uncached (Supabase queries, `params`, `searchParams`) must be inside `<Suspense>`, and data components should call `await connection()` from `next/server` first so products are fresh on every request.

### Folder layout
- `src/app/`: routes. `src/components/`: UI. `src/lib/`: `supabase.ts`, `products.ts`. `src/data/products.ts`: local fallback products.
- `supabase/schema.sql`: tables, RLS and seed data (run once in the Supabase SQL Editor).

### Spec
- Prices are whole Egyptian pounds, shown like "85 EGP" (use `formatPrice`).
- Env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Never put secret keys (service_role) in client code.
- Tables: `products(id, slug, name, description, price, category, emoji, image_url, created_at)` and `orders(id uuid, customer_name, email, phone, address, items jsonb, total, created_at)`. RLS: anyone can read products and insert orders, nothing else.
- Routes: `/` hero + product grid, `/products/[slug]`, `/cart`, `/checkout`, `/thank-you?order=<id>`. Header on every page with logo and cart count.
- Cart lives in the browser (localStorage key `bean-byte-cart`). No payments, no login, no admin, no stock.
- Product picture: show `image_url` if set (local photos in `public/images/<slug>.webp`, shown with `next/image`), otherwise the emoji large on a soft tinted square.
- Look: warm cream and white surfaces, real coffee photos, one warm accent colour (burnt orange), rounded cards, soft shadows, a 3D/immersive feel. Scroll animation is welcome (scroll-driven hero, fade-up cards, hover tilt) but content must stay readable without it, and switch it all off under `prefers-reduced-motion`.
- Orders: generate the id with `crypto.randomUUID()` on the client, send it in the insert, and call `.insert()` WITHOUT `.select()` (RLS gives no select on orders).
