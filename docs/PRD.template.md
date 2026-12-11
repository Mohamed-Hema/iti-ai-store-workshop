# PRD: [[ STORE NAME ]] ([[ WHAT YOU SELL ]] store)

> Template. Your AI agent fills the blanks from your screenshots and notes (see `docs/prompts/2-screenshots-to-prd.template.md`). Keep the "Rules" section: it makes the app work.

## Goal
Build a small online store for "[[ STORE NAME ]]". A visitor can browse products, add them to a cart, and place an order. The order is saved in Supabase.

## Users
- **Shopper:** [[ WHO BUYS IT ]], on a phone or laptop.
- **Shop owner (later):** reads orders in the Supabase table editor. No admin page is needed.

## Design reference
Match the screenshots in `docs/design/` (`01-home.png` to `05-thank-you.png`).
Where they disagree with this PRD, **the PRD wins on behaviour, the screenshots win on look.**

## Look and feel
- [[ COLOURS, FONTS, VIBE, e.g. dark, minimal, one accent colour ]]
- [[ ANIMATIONS, e.g. cards fade in on scroll; or "none" ]] (switched off for visitors who prefer reduced motion)
- Pictures: [[ photos in public/images/ / illustrations / emoji ]]

## Tech and data
- Next.js 16 (App Router, TypeScript, Tailwind v4). Supabase via `@supabase/supabase-js`.
- Already in the repo: `src/lib/supabase.ts`, `src/lib/products.ts` (`getProducts()`, `getProductBySlug(slug)`, `formatPrice()`), `src/data/products.ts`, `supabase/schema.sql`. Reuse them.
- Tables: `products(id, slug, name, description, price, category, emoji, image_url nullable, created_at)` and `orders(id uuid, customer_name, email, phone nullable, address, items jsonb [{slug,name,price,quantity}], total, created_at)`.
- Currency: [[ CURRENCY, e.g. whole EGP shown like "85 EGP" ]].
- Products: [[ LIST OF PRODUCTS with price and category ]]

## Pages and acceptance criteria

### 1. Home `/`
- [ ] Hero with the shop name and a short line: [[ HERO TEXT ]].
- [ ] Grid of all products: picture, name, price, link to the product page.
- [ ] Header with logo and cart count is visible.
- [ ] [[ EXTRA, e.g. category chips ]]

### 2. Product `/products/[slug]`
- [ ] Shows name, description, category, price, picture.
- [ ] Quantity selector (minimum 1).
- [ ] "Add to cart" adds the item and updates the header count.
- [ ] Unknown slug shows a friendly "not found" page.
- [ ] [[ EXTRA ]]

### 3. Cart `/cart`
- [ ] Lists items with quantity, line price, and total.
- [ ] + and - change quantity (never below 1). A remove button deletes the line.
- [ ] Empty cart shows a message and a link back to the shop.
- [ ] "Checkout" button goes to `/checkout`.
- [ ] [[ EXTRA ]]

### 4. Checkout `/checkout`
- [ ] Form: name (required), email (required, valid), phone (optional), address (required).
- [ ] Order summary and total.
- [ ] Empty cart redirects to or links back to `/cart`.
- [ ] Submit inserts one row into `orders`, clears the cart, and goes to `/thank-you?order=<id>`.
- [ ] Clear error if the insert fails. The cart is kept. The button is disabled while sending.

### 5. Thank you `/thank-you?order=<id>`
- [ ] Shows a thank-you message and the order id.
- [ ] Link back to the home page.
- [ ] Missing `order` param still shows a safe page.

## Rules (keep these: they make the app work)
- **Cart:** stored in `localStorage` under one key (keep `bean-byte-cart` or rename it everywhere). Each item stores `slug`, `name`, `price`, `emoji`, `image_url` and `quantity`.
- **Order insert:** create the id with `crypto.randomUUID()` on the client. Call `.insert()` **without** `.select()` (the public role cannot read orders). Save `items` as `[{slug,name,price,quantity}]` and `total` as the sum of price x quantity.
- **Validation:** check fields on the client, show messages next to the fields.
- **Empty and error states:** every page handles no data, loading, and failure.
- **Next 16:** `cacheComponents` is on. Uncached data must be inside `<Suspense>`. Read `node_modules/next/dist/docs/` before writing Next code.
- **Mobile-first:** works at 360px wide. Tap targets at least 44px.
- **Accessibility:** one `h1` per page, labels on every input, alt text or `aria-label` for pictures, visible focus, keyboard usable.
- **Secrets:** use only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Never add a service-role key.
- **Demo mode:** when Supabase is not connected, products load from local demo data and the app still runs.

## Out of scope
Payments, login, admin page, stock levels, [[ MORE ]].

## Definition of done
- [ ] All 5 pages work and match the screenshots.
- [ ] `npm run build` passes with no errors.
- [ ] Placing an order shows a new row in the Supabase `orders` table.
