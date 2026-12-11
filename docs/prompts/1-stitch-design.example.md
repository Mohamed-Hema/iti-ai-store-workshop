# Step 1 example: Bean & Byte in Google Stitch

This is the template filled in for our example store. Use it to see how detailed a good prompt is. Do **not** just copy it: make your own store.

How the blanks were filled:

| Blank | Bean & Byte |
|---|---|
| STORE NAME | Bean & Byte |
| WHAT YOU SELL | specialty coffee, tea, pastries and coffee beans |
| WHO BUYS IT | people in Cairo who want good coffee fast |
| VIBE | white and clean, 3D immersive |
| COLOURS | cream and white, warm near-black text, one accent: burnt orange |
| FONTS | Rubik for headings, Plus Jakarta Sans for body |
| SCREENS | home, product, cart, checkout, thank-you |

## Style prompt (paste first)

```text
Design system for "Bean & Byte", a premium specialty coffee shop website in Cairo.
Background: warm cream (#FAF8F6, with #F7EFEB bands) and white cards, lots of space. Text: warm near-black (#1E1B19), secondary text warm grey (#625D5B), hairlines #E9E1DD. ONE warm accent colour only: burnt orange (#C2410C) for buttons, prices and highlights.
Look: immersive and 3D. A glossy 3D-rendered coffee bean is the hero object, with a few loose beans floating around it and soft shadows that give depth.
Photography: realistic, bright, high-quality coffee photography (latte art, espresso, croissants, coffee beans) for every product and the hero. No emoji, no illustrations.
Shapes: rounded cards (20px) and pill buttons, soft subtle shadows, thin warm-grey borders.
Fonts: Rubik for headings (semi-bold, tight), Plus Jakarta Sans for body text.
Motion (describe it in the design notes): scroll-driven. The 3D bean spins and grows as you scroll, then dissolves into the hero photo. A pinned "roastery story" section changes step as you scroll. Product cards fade up one after another and tilt in 3D under the mouse. Buttons shrink slightly when pressed, the cart badge bumps when the count changes. All motion is switched off for visitors who prefer reduced motion.
Currency is Egyptian pounds, written like "85 EGP". Use this style for every screen.
```

## 1 Home

```text
Home page for Bean & Byte (desktop website).
Sticky translucent header: round orange bean logo + "Bean & Byte" on the left, "Menu" and "Our craft" links and a round cart icon button with an orange count badge on the right.
Hero (immersive): cream background, small pill "Zamalek, Cairo", big centered headline "Every great morning starts with a bean." (last word in orange), a large glossy 3D coffee bean below it with a few smaller beans floating around, and a "Scroll" cue. Below it, the second hero: headline "Coffee worth a second cup.", one short line, buttons "Order now" (orange) and "Our craft" (outlined), and a large rounded bright photo of a coffee mug and croissant.
A big ribbon of scrolling words in two rows: "TOASTED DAILY IN ZAMALEK" and "ESPRESSO, FLAT WHITE, MATCHA, FRENCH BUTTER" (second row in orange).
Menu section with category chips: All, Coffee, Tea, Bakery, Beans.
Product grid (4 columns on desktop). Each card: real photo, category in small orange capitals, name, one-line description, price and a small orange "Add" button:
- Espresso, 45 EGP
- Flat White, 75 EGP
- Iced Latte, 85 EGP
- Spanish Latte, 95 EGP
- Matcha Latte, 110 EGP
- Butter Croissant, 60 EGP
- Chocolate Cookie, 40 EGP
- House Beans 250g, 320 EGP
"The roastery story" section: four numbered steps on the left (green Arabica, small-batch roast, dialled in every morning, delivered in Cairo) and a tall latte-art photo on the right.
"Why Bean & Byte" section: 3 cards with line icons (roasted in small batches, honest ingredients, delivered in Cairo).
Footer with the logo, roastery address and hours (14 Brazil Street, Zamalek) and a few links.
```

## 2 Product

```text
Product detail page in the same style as the home screen, for "Flat White".
Same header with cart count 2.
Left: a big rounded latte-art photo. Right: category "Coffee" in small orange capitals, name "Flat White", price "75 EGP", a two-line description, a quantity selector (minus, 1, plus), and a big orange button "Add to cart — 75 EGP".
Above: a small link "Back to the menu".
```

## 3 Cart

```text
Cart page in the same style as the home screen.
Title "Your cart". A list of 3 items as rounded cards, each row has a small photo, name, unit price, quantity selector (minus and plus), line total, and a "Remove" button:
- Flat White, 75 EGP, quantity 2, 150 EGP
- Butter Croissant, 60 EGP, quantity 1, 60 EGP
- Espresso, 45 EGP, quantity 1, 45 EGP
Right side: a sticky summary card "Order total 255 EGP" and a big orange "Checkout" button.
Also show a small empty state: "Your cart is empty." with a button "Browse the menu".
Also design the same cart as a slide-over drawer that opens from the right when you tap the header cart icon (dimmed page behind, close button, items, total, "Checkout" and "View full cart" buttons).
```

## 4 Checkout

```text
Checkout page in the same style as the home screen.
Title "Checkout". Left: a rounded card with a form: "Full name", "Email", "Phone (optional)", "Delivery address", and a big orange button "Place order (255 EGP)".
Right: an order summary card with the same 3 items (2 x Flat White 150 EGP, 1 x Butter Croissant 60 EGP, 1 x Espresso 45 EGP) and "Total 255 EGP".
Show small error text styles under the fields. No payment fields.
```

## 5 Thank you

```text
Thank-you page in the same style as the home screen.
Centered: a big orange circle with a white check mark (it draws itself with a small pulse ring around it), headline "Thank you for your order!", the line "We got your order and we are getting it ready.", a grey pill "Order reference: 7F3A2C91", and an orange button "Back to the menu".
```

## Remix ideas

- **Dark mode:** "Make a dark version of the home screen: near-black espresso background, off-white text, same burnt orange accent."
- **Arabic RTL:** "Redo the home screen in Arabic, right-to-left, with an Arabic font. Keep the same products and prices."
- **Different store:** "Same layout, but a plant shop called Green Corner with a fresh green palette and 8 plants."

Export the screens as `01-home.png` to `05-thank-you.png` in `docs/design/`.
