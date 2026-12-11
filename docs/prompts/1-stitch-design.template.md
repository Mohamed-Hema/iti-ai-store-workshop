# Step 1: Design your store in Google Stitch

> Stitch changes often. Check https://stitch.withgoogle.com before you start. Button names may differ.

## How to use Stitch
1. Sign in with your Google account.
2. Start a new project. Choose **Web** (desktop website).
3. Paste the main prompt below (with your blanks filled). Generate the **home page first**.
4. Ask for small changes, one at a time.
5. For the next screens, say "in the same style as the home screen" so they match.
6. Export each screen as an image (see "Export your screens").

## Main prompt (fill the blanks)

```text
Design a website for "[[ STORE NAME ]]". It sells [[ WHAT YOU SELL ]]. The customers are [[ WHO BUYS IT ]].
Vibe: [[ VIBE: e.g. minimal / playful / luxury / 3D immersive ]].
Colours: [[ COLOURS ]].
Fonts: [[ FONTS or "pick for me" ]].
Product pictures: realistic, high-quality photos (or write: bold illustrations / emoji).
Rounded cards, lots of space. Prices are written like "[[ PRICE FORMAT, e.g. 85 EGP ]]".

Products:
[[ 6-10 PRODUCTS with prices ]]

Screens to design: [[ SCREENS: home, product, cart, checkout, thank-you (+ optional extras) ]].
Start with the home page: header with logo and cart icon, a hero section, a product grid, a footer.

Special requests: [[ SPECIAL REQUESTS ]]
```

## Using reference screenshots

If you collected screenshots in step 0, attach them in Stitch (look for an image or attach option in the prompt box). Then add this to your prompt:

```text
Use the layout and feel of the attached screenshot as inspiration. Do not copy its brand, logo, name or text. Use my store name, products and colours.
```

## Next screens (same style)

Send these one by one after the home page looks good.

```text
Same style as the home screen. Next screen: product detail page for "[[ ONE OF YOUR PRODUCTS ]]". Show big photo, name, price, short description, quantity selector and an "Add to cart" button.
```

```text
Same style as the home screen. Next screen: cart page. Show 3 sample items with quantity buttons, a remove button, the total, and a "Checkout" button. [[ SPECIAL REQUESTS ]]
```

```text
Same style as the home screen. Next screen: checkout page with a form (name, email, phone optional, address) and an order summary with the total. No payment fields.
```

```text
Same style as the home screen. Next screen: thank-you page with a big check mark, "Thank you for your order!", a sample order number and a "Back to the shop" button.
```

## Editing prompts (change one thing at a time)

```text
Make the hero section more [[ e.g. bold / calm / playful / premium ]].
```

```text
Change the colours to [[ NEW COLOURS ]]. Keep everything else the same.
```

```text
On the [[ SCREEN NAME ]] screen, make [[ WHAT TO CHANGE ]].
```

```text
Same style as the home screen. Add one more screen: [[ EXTRA SCREEN, e.g. about us / contact / wishlist ]].
```

## Ideas if you're stuck
- Scroll animations: a big object that spins or grows as you scroll.
- 3D look: a glossy 3D product in the hero, cards that tilt when you hover.
- Dark mode version of the home page.
- Arabic version with right-to-left (RTL) layout.
- Seasonal theme: Ramadan, summer sale, back to school.
- A "Why us" section with 3 icons.
- A category filter (chips) above the product grid.

## Export your screens

Save each screen as an image. Use Stitch's export or download option, or take a screenshot of the screen. Put the files in `docs/design/` with exactly these names:

| Screen | File name |
|---|---|
| Home | `01-home.png` |
| Product | `02-product.png` |
| Cart | `03-cart.png` |
| Checkout | `04-checkout.png` |
| Thank you | `05-thank-you.png` |

Extra screens: name them `06-...png`, `07-...png`.

Don't spend more than 10 minutes here. Next: `2-screenshots-to-prd.template.md`.
