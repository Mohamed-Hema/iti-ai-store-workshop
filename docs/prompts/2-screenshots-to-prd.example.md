# Step 2 example: Bean & Byte

The template filled in for the coffee shop.

```text
Look at all the screenshots in docs/design/ and read my notes below. Then write docs/PRD.md for my store. Use docs/PRD.template.md as the structure. Keep it to about 1-2 screens of text.

My store in one sentence: Bean & Byte is a specialty coffee shop in Zamalek, Cairo. People order coffee, tea, pastries and beans online.

Must-have features:
- Home page with hero and product grid
- Product page with quantity and Add to cart
- Cart with + / - / remove and total
- Checkout form that saves the order in Supabase
- Thank-you page with the order id
- 3D immersive look from the screenshots, real photos from public/images/

Nice-to-have (put these in a separate list, not in the acceptance criteria):
- Category chips on the home page
- Cart drawer that slides in from the right

Out of scope (do not build):
Payments, login, admin page, stock levels, search, reviews, emails.

My products: use the ones in the screenshots (Espresso 45, Flat White 75, Iced Latte 85, Spanish Latte 95, Matcha Latte 110, Butter Croissant 60, Chocolate Cookie 40, House Beans 250g 320; prices in EGP).

Before you write anything, ask me up to 5 short questions about anything unclear. Wait for my answers.

When the PRD is done, also:
1. Update the seed data in supabase/schema.sql to my products.
2. Update src/data/products.ts (the demo data) to the same products.
3. Update the store name, currency and categories wherever they appear, but do not change how the cart, checkout or Supabase code works.
Do not build the pages yet. Show me the PRD first.
```

The result is `docs/PRD.md` in this project. Open it and compare.
