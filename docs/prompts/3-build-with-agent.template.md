# Step 3: Build with the agent (rounds A to E)

Open your project folder in your agent. Paste **one round at a time**. After each round, check the page at http://localhost:3000 (run `npm run dev` first).

How to use the blanks:
- `[[ ATTACH: which screenshot ]]`: attach that image in the agent and keep the file path in the text. Or delete the line.
- `[[ EXTRA FEATURES FOR THIS ROUND ]]`: things you want on top. Write "none" if nothing.
- `[[ STYLE NOTES / ANIMATIONS ]]`: for example "fade cards in when they scroll into view" or "none".

The lines that are **not** in blanks keep your app working (Suspense, Supabase insert without `.select()`, the cart in localStorage, `npm run build`). Please do not delete them.

## Round A: plan first

```text
Read the rules file for your agent (GEMINI.md, CLAUDE.md or AGENTS.md), then docs/PRD.md, then look at all the screenshots in docs/design/.
Do NOT write code yet. Give me:
1. A short summary of what we are building.
2. A plan in 4 steps: home + product pages, cart, checkout + thank-you, final review.
3. The list of files you will create or change.
4. Anything in the PRD or screenshots that is unclear or in conflict.
Remember: the PRD wins on behaviour, the screenshots win on look.
My extra notes: [[ ANYTHING ELSE THE AGENT SHOULD KNOW ]]
```

## Round B: home + product pages

```text
Plan approved. Now build step 1: the shared layout and header (logo + cart count), the home page "/" and the product page "/products/[slug]".
[[ ATTACH: which screenshot ]] Match docs/design/01-home.png and docs/design/02-product.png.
Use getProducts(), getProductBySlug() and formatPrice() from src/lib/products.ts. Do not change those files unless the PRD needs it (for example the currency).
Read node_modules/next/dist/docs/ about cacheComponents first. Uncached data must be inside <Suspense> with a loading fallback.
Show an unknown slug as a friendly not-found page.
Extra features for this round: [[ EXTRA FEATURES FOR THIS ROUND ]]
Style notes / animations: [[ STYLE NOTES / ANIMATIONS ]]
When done, run npm run build and fix errors. Tell me how to check it.
```

## Round C: cart

```text
Now step 2: the cart.
- Store the cart in localStorage under the key "bean-byte-cart" (each item: slug, name, price, emoji, image_url, quantity).
- Make a small cart provider/hook. The header shows the item count.
- Product page "Add to cart" adds the chosen quantity.
- Build "/cart": +/- buttons, remove, line totals, total, empty state, Checkout button.
- Avoid hydration mismatches: render the count only after the component has mounted on the client.
[[ ATTACH: which screenshot ]] Match docs/design/03-cart.png.
Extra features for this round: [[ EXTRA FEATURES FOR THIS ROUND ]]
Style notes / animations: [[ STYLE NOTES / ANIMATIONS ]]
The cart page should need no extra database call. Compute totals as price x quantity. Run npm run build when done.
```

## Round D: checkout + thank-you

```text
Now step 3: checkout and thank-you.
- "/checkout": fields name, email, phone (optional), address. Validate on the client and show messages next to the fields.
- On submit: create the id with crypto.randomUUID(), insert one row into the "orders" table with supabase from src/lib/supabase.ts, using .insert() WITHOUT .select(). items = [{slug,name,price,quantity}], total = sum of price x quantity.
- On success: clear the cart and go to /thank-you?order=ORDER_ID. On error: show a clear message and keep the cart. Disable the button while sending.
- "/thank-you" shows the order id.
- If Supabase is not connected, show a friendly message instead of crashing.
[[ ATTACH: which screenshot ]] Match docs/design/04-checkout.png and docs/design/05-thank-you.png.
Extra features for this round: [[ EXTRA FEATURES FOR THIS ROUND ]]
Style notes / animations: [[ STYLE NOTES / ANIMATIONS ]]
Run npm run build when done.
```

## Round E: review against the PRD

```text
Review your work against docs/PRD.md. Go through every acceptance checkbox, one by one. For each: say Pass or Fail, with the file that proves it.
Also check: mobile layout at 360px, labels on inputs, alt text or aria-labels, no secret keys in client code, no console errors, and npm run build passes.
Also check these things I care about: [[ EXTRA THINGS TO CHECK ]]
Fix every gap you find, then show me the updated checklist.
```

## Add your own feature (mini template)

Use this after round D, when the basic store works. One feature at a time.

```text
Add this feature to my store: [[ FEATURE, e.g. wishlist / search / reviews / WhatsApp order button / discount code ]].
How it should work: [[ DESCRIBE WHAT THE USER SEES AND DOES ]].
Where it appears: [[ WHICH PAGE(S) ]].
Rules: keep the existing cart and order code working. Do not add secret keys to the browser. If you need a new Supabase table, show me the SQL first and wait.
Run npm run build when done and tell me how to test it.
```

Ideas: a wishlist (save favourites in localStorage), a search box, product reviews, a "Order on WhatsApp" button with the cart text, a discount code field, a "recently viewed" row.
