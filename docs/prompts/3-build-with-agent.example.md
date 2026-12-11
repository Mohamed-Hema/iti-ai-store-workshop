# Step 3 example: Bean & Byte build rounds

These are the rounds filled in for the coffee shop. Notice how the fixed core is the same as in the template.

## Round A: plan first

```text
Read GEMINI.md, AGENTS.md and docs/PRD.md. Then look at all the screenshots in docs/design/ (01-home.png to 05-thank-you.png).
Do NOT write code yet. Give me:
1. A short summary of what we are building.
2. A plan in 4 steps: home + product pages, cart, checkout + thank-you, final review.
3. The list of files you will create or change.
4. Anything in the PRD or screenshots that is unclear or in conflict.
Remember: the PRD wins on behaviour, the screenshots win on look.
```

## Round B: home + product pages

```text
Plan approved. Now build step 1: the shared layout and header (logo + cart count placeholder), the home page "/" and the product page "/products/[slug]".
Match docs/design/01-home.png and docs/design/02-product.png.
Use getProducts(), getProductBySlug() and formatPrice() from src/lib/products.ts. Do not change those files.
Read node_modules/next/dist/docs/ about cacheComponents first. Put uncached data inside <Suspense> with a loading fallback.
Follow the PRD acceptance criteria for pages 1 and 2. Show an unknown slug as a friendly not-found page.
When done, run npm run build and fix errors. Tell me how to check it.
```

## Round C: cart

```text
Now step 2: the cart.
- Store the cart in localStorage under the key "bean-byte-cart" (each item: slug, name, price, emoji, image_url, quantity).
- Make a small cart provider/hook. The header must show the item count.
- Product page "Add to cart" adds the chosen quantity.
- Build "/cart" to match docs/design/03-cart.png: +/- buttons, remove, line totals, total, empty state, Checkout button.
- Avoid hydration mismatches: render the count only after the component has mounted on the client.
The cart page should need no extra database call. Compute totals as price x quantity. Run npm run build when done.
```

## Round D: checkout + thank-you

```text
Now step 3: checkout and thank-you.
- "/checkout" matches docs/design/04-checkout.png. Fields: name, email, phone (optional), address. Validate on the client and show messages next to the fields.
- On submit: create the id with crypto.randomUUID(), insert one row into the "orders" table with supabase from src/lib/supabase.ts, using .insert() WITHOUT .select(). items = [{slug,name,price,quantity}], total = sum of price x quantity.
- On success: clear the cart and go to /thank-you?order=ORDER_ID. On error: show a clear message and keep the cart. Disable the button while sending.
- "/thank-you" matches docs/design/05-thank-you.png and shows the order id.
- If Supabase is not connected, show a friendly message instead of crashing.
Run npm run build when done.
```

## Round E: review against the PRD

```text
Review your work against docs/PRD.md. Go through every acceptance checkbox, one by one. For each: say Pass or Fail, with the file that proves it.
Also check: mobile layout at 360px, labels on inputs, alt text or aria-labels, no secret keys in client code, no console errors, and npm run build passes.
Fix every gap you find, then show me the updated checklist.
```

## Example "own feature" prompt

```text
Add this feature to my store: a "Order on WhatsApp" button.
How it should work: on the cart page, a button opens WhatsApp with a message that lists the items and the total.
Where it appears: the cart page, under the Checkout button.
Rules: keep the existing cart and order code working. Do not add secret keys to the browser. If you need a new Supabase table, show me the SQL first and wait.
Run npm run build when done and tell me how to test it.
```
