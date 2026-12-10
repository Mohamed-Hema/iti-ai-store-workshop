# Workshop prompts (Bean & Byte)

Copy-paste prompts for the workshop "From Screenshot to Website with AI". Use the copy button on each code block.

## How to use with Google Antigravity

1. Open this project folder in Google Antigravity.
2. Open the agent panel (it uses Gemini).
3. Attach the screenshots from `docs/design/` (`01-home.png` to `05-thank-you.png`) in the agent panel. Also write the file paths in your prompt, so the agent can always find them.
4. Paste one build prompt at a time (Round A to E). Read the answer and check the page at http://localhost:3000 before the next round.
5. The Stitch prompts are for Google Stitch (stitch.withgoogle.com): choose Web, paste the style first, then each screen.

If you prefer Claude Code, the same prompts work there too.

## Stitch: style

```text
Design system for "Bean & Byte", a small friendly coffee shop website.
Colors: cream background (#FAF3E7), espresso brown for text and buttons (#3B2418), one warm caramel accent (#C97B3D) for highlights and prices. White cards.
Shapes: rounded cards and buttons (16px radius), soft shadows.
Font: a friendly, modern sans-serif with clear headings.
Product pictures: large emoji on a soft colored circle, or warm coffee photography.
Mood: warm, cozy, clean, lots of space. Currency is Egyptian pounds, written like "85 EGP".
Use this style for every screen.
```

## Stitch: 1 Home

```text
Home page for Bean & Byte.
Top bar: logo "Bean & Byte" on the left, links "Menu" and a cart icon with a count badge on the right.
Hero: headline "Fresh coffee, ready when you are", one short line below, and a button "Order now".
Category chips: All, Coffee, Tea, Bakery, Beans.
Product grid (3 columns on desktop), each card shows emoji, name, price, and a small "View" button:
- Espresso, 45 EGP
- Flat White, 75 EGP
- Iced Latte, 85 EGP
- Spanish Latte, 95 EGP
- Matcha Latte, 110 EGP
- Butter Croissant, 60 EGP
- Chocolate Cookie, 40 EGP
- House Beans 250g, 320 EGP
Simple footer with the shop name.
```

## Stitch: 2 Product

```text
Product detail page in the same style as the home screen, for "Iced Latte".
Same top bar with cart count 2.
Left: a big emoji picture on a rounded card. Right: name "Iced Latte", category tag "Coffee", price "85 EGP", a two-line description, a quantity selector (minus, 1, plus), and a big button "Add to cart".
Below the button: a small link "Back to menu".
```

## Stitch: 3 Cart

```text
Cart page in the same style as the home screen.
Title "Your cart". A list of 3 items, each row has emoji, name, unit price, quantity selector (minus and plus), line total, and a remove button:
- Iced Latte, 85 EGP, quantity 2, 170 EGP
- Butter Croissant, 60 EGP, quantity 1, 60 EGP
- Espresso, 45 EGP, quantity 1, 45 EGP
Right side summary card: "Total 275 EGP" and a big button "Checkout". Link "Continue shopping".
Also show a small note for the empty state: "Your cart is empty".
```

## Stitch: 4 Checkout

```text
Checkout page in the same style as the home screen.
Title "Checkout". Left: a form with fields "Full name", "Email", "Phone (optional)", "Delivery address", and a button "Place order".
Right: an order summary card with the same 3 items (Iced Latte x2 170 EGP, Butter Croissant x1 60 EGP, Espresso x1 45 EGP) and "Total 275 EGP".
Show small helper text under the fields. No payment fields.
```

## Stitch: 5 Thank you

```text
Thank-you page in the same style as the home screen.
Centered card with a big check icon, headline "Thank you for your order!", the text "Your order number is" followed by a short sample id, a line "We'll start preparing your coffee soon.", and a button "Back to menu".
```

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

## Fix-it prompts

Paste the matching prompt. Replace the words in brackets.

### Build error about Suspense / cacheComponents

```text
npm run build fails with an error about uncached data or Suspense (cacheComponents). Read node_modules/next/dist/docs/ about cacheComponents and Suspense. Fix it by putting the data-fetching component inside <Suspense> with a fallback. Do not turn cacheComponents off. Here is the error: (paste the error here)
```

### Order insert fails (RLS error)

```text
Placing an order fails with a Supabase error: (paste the error here). Check supabase/schema.sql: public may only insert orders, not read them. Fix the client code so it calls .insert() without .select(). Also tell me what I should check in Supabase (table exists, RLS policy exists, env vars are right).
```

### Hydration mismatch on cart count

```text
I get a hydration mismatch warning on the cart count in the header. The server renders 0 but the browser reads localStorage. Fix it so the count renders only after mount (or use a pattern that is safe for SSR) and no warning appears in the console.
```

### Layout broken on mobile

```text
The layout is broken on a phone-size screen (360px wide): (describe what you see). Make the whole site mobile-first: single column grid on small screens, no horizontal scroll, buttons at least 44px tall. Check every page.
```

### Design does not match the screenshot

```text
The home page does not match docs/design/01-home.png. Open the screenshot again and compare it with the page. List the differences (colors, spacing, fonts, card shapes, layout), then fix them. Keep the behaviour from the PRD unchanged. (Change the page name and file for other pages.)
```

### Anything else: stuck

```text
Stop and explain what you tried and what failed. Do not change more files yet. Suggest two ways to fix it and wait for my choice.
```

## Review checklist

AI is fast but not always right. Tick each item yourself.

### Works for people

- [ ] Mobile: open the site at phone width (360px). No sideways scrolling, buttons easy to tap.
- [ ] Keyboard: use only Tab, Shift+Tab and Enter. You can reach everything and see the focus.
- [ ] Labels and alt text: every input has a label. Pictures have alt text or an aria-label.
- [ ] Empty cart: cart and checkout show a helpful message, not a broken page.
- [ ] Form validation: try an empty form, a wrong email, a missing address. Clear messages appear.
- [ ] Errors are shown: break the Supabase URL. The user sees a friendly error and the cart is kept.
- [ ] Bad links: open /products/does-not-exist and /thank-you with no order. No crash.

### Correct data

- [ ] Total is right: 2 Iced Latte (85) + 1 Butter Croissant (60) + 1 Espresso (45) = 275 EGP.
- [ ] The order row in Supabase has the right name, email, items and total.
- [ ] Prices in a browser cart can be edited by a user. Fine for a workshop; a real shop re-checks on the server.

### Safe and clean

- [ ] No secret keys in client code. Search for service_role, secret and long keys. Only the publishable key is allowed.
- [ ] .env.local is not committed to Git.
- [ ] Row Level Security is on: public can read products and add orders, but not read orders.
- [ ] No console errors or warnings (look for hydration warnings).
- [ ] npm run build passes with no errors.
