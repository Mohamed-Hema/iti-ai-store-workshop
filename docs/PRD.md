> Example PRD — write your own from docs/PRD.template.md

# PRD: Bean & Byte (coffee shop store)

## Goal
Build a small online store for "Bean & Byte", a coffee shop. A visitor can browse products, add them to a cart, and place an order. The order is saved in Supabase.

## Users
- **Shopper:** a phone or laptop user who wants to order coffee fast.
- **Shop owner (later):** reads orders in the Supabase table editor. No admin page is needed.

## Design reference
Match the screenshots in `docs/design/` (`01-home.png` to `05-thank-you.png`).
Where they disagree with this PRD, **the PRD wins on behaviour, the screenshots win on look.**

## Look and feel
- Warm cream and white surfaces, lots of space, one warm accent colour (burnt orange), rounded cards, soft shadows.
- 3D, immersive look: a glossy 3D coffee bean in the hero, cards that tilt in 3D on hover, a slide-over cart drawer. Scroll animation (the bean spins as you scroll, a pinned story section, staggered card reveals) that is switched off completely for visitors who prefer reduced motion.
- Real coffee photos from `public/images/` (`hero.webp`, and `<slug>.webp` for each product; credits in `public/images/CREDITS.md`). Products use them through `image_url`; the emoji is the fallback when `image_url` is empty.
- Animation is for polish, never required to read the page: scroll-driven hero and story, cards fade up as they scroll into view, slow photo zoom and 3D tilt on hover, button press feedback, cart badge bump. All of it is switched off when the user prefers reduced motion.

## Tech and data
- Next.js 16 (App Router, TypeScript, Tailwind v4). Supabase via `@supabase/supabase-js`.
- Already in the repo: `src/lib/supabase.ts`, `src/lib/products.ts` (`getProducts()`, `getProductBySlug(slug)`, `formatPrice()`), `src/data/products.ts`, `supabase/schema.sql`. Reuse them. Do not rewrite them.
- Tables: `products(id, slug, name, description, price, category, emoji, image_url nullable, created_at)` and `orders(id uuid, customer_name, email, phone nullable, address, items jsonb [{slug,name,price,quantity}], total, created_at)`.
- Prices are whole Egyptian pounds, shown like `85 EGP`.

## Pages and acceptance criteria

### 1. Home `/`
- [ ] Hero with shop name and a short line.
- [ ] Grid of all products: photo (`image_url`, emoji if empty), name, price, link to the product page.
- [ ] Optional: category chips (Coffee, Tea, Bakery, Beans) that filter the grid.
- [ ] Header with logo and cart count is visible.

### 2. Product `/products/[slug]`
- [ ] Shows name, description, category, price, photo (emoji if there is no `image_url`).
- [ ] Quantity selector (minimum 1).
- [ ] "Add to cart" adds the item and updates the header count.
- [ ] Unknown slug shows a friendly "not found" page.

### 3. Cart `/cart`
- [ ] Lists items with quantity, line price, and total.
- [ ] + and - change quantity. Going below 1 is not allowed. A remove button deletes the line.
- [ ] Empty cart shows a message and a link back to the shop.
- [ ] "Checkout" button goes to `/checkout`.

### 4. Checkout `/checkout`
- [ ] Form: name (required), email (required, valid), phone (optional), address (required).
- [ ] Order summary and total beside or below the form.
- [ ] Empty cart redirects to or links back to `/cart`.
- [ ] Submit inserts one row into `orders`, clears the cart, and goes to `/thank-you?order=<id>`.
- [ ] Shows a clear error if the insert fails. The cart is kept in that case. The button is disabled while sending.

### 5. Thank you `/thank-you?order=<id>`
- [ ] Shows a thank-you message and the order id.
- [ ] Link back to the home page.
- [ ] Missing `order` param still shows a safe page.

## Rules
- **Cart:** stored in `localStorage` under the key `bean-byte-cart`. Each item stores `slug`, `name`, `price`, `emoji`, `image_url` and `quantity`, so the cart page needs no extra database call. (Fine for a workshop; a real shop would re-check prices on the server.)
- **Order insert:** create the id with `crypto.randomUUID()` on the client. Call `.insert()` **without** `.select()` (the public role cannot read orders). Save `items` as `[{slug,name,price,quantity}]` and `total` as the sum of price x quantity.
- **Validation:** check fields on the client, show messages next to the fields.
- **Empty and error states:** every page handles no data, loading, and failure.
- **Next 16:** `cacheComponents` is on. Uncached data must be inside `<Suspense>`. Read `node_modules/next/dist/docs/` before writing Next code.
- **Mobile-first:** works at 360px wide. Tap targets at least 44px.
- **Accessibility:** one `h1` per page, labels on every input, alt text or `aria-label` for pictures, visible focus, keyboard usable.
- **Secrets:** use only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Never add a service-role key.
- **Demo mode:** when Supabase is not connected, products load from local demo data and the app still runs.

## Out of scope
Payments, login, admin page, stock levels, search, reviews, emails.

## Definition of done
- [ ] All 5 pages work and match the screenshots.
- [ ] `npm run build` passes with no errors.
- [ ] Placing an order shows a new row in the Supabase `orders` table.
