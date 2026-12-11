# Step 4: Fix problems and review

## Fix-it prompts

Something broke? Do not start over. Paste the matching prompt and replace the `[[ ]]` blanks.

## Build error about Suspense / cacheComponents

```text
npm run build fails with an error about uncached data or Suspense (cacheComponents). Read node_modules/next/dist/docs/ about cacheComponents and Suspense. Fix it by putting the data-fetching component inside <Suspense> with a fallback. Do not turn cacheComponents off. Here is the error: [[ paste the error ]]
```

## Order insert fails (RLS error)

```text
Placing an order fails with a Supabase error: [[ paste the error ]]. Check supabase/schema.sql: public may only insert orders, not read them. Fix the client code so it calls .insert() without .select(). Also tell me what I should check in Supabase (table exists, RLS policy exists, env vars are right).
```

## Hydration mismatch on cart count

```text
I get a hydration mismatch warning on the cart count in the header. The server renders 0 but the browser reads localStorage. Fix it so the count renders only after mount (or use a pattern that is safe for SSR) and no warning appears in the console.
```

## Layout broken on mobile

```text
The layout is broken on a phone-size screen (360px wide): [[ describe what you see ]]. Make the whole site mobile-first: single column grid on small screens, no horizontal scroll, buttons at least 44px tall. Check every page.
```

## Design does not match the screenshot

```text
The home page does not match docs/design/01-home.png. Open the screenshot again and compare it with the page. List the differences (colors, spacing, fonts, card shapes, layout), then fix them. Keep the behaviour from the PRD unchanged. (Change the page name and file for other pages.)
```

## Anything else: stuck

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
