# Supabase setup (the database)

Your store needs a place to keep **products** and **orders**. We use Supabase (a free cloud database). Do this once. It takes about 8 minutes.

## 1. Create the project
1. Go to https://supabase.com and sign in (GitHub is the fastest).
2. Click **New project**. Name it after your shop. Generate a database password and **save it** (the website never uses it). Pick the region closest to you and the **Free** plan. Click **Create**.
3. Wait about 2 minutes while it starts.

## 2. Create the tables
1. Open **SQL Editor** and click **New query**.
2. Open `supabase/schema.sql` in your editor, copy **all** of it, paste it, and click **Run**.
3. You should see "Success. No rows returned". Open **Table editor**: `products` has 8 rows and `orders` is empty.

It is safe to run the file twice.

### Without SQL (by hand)
In **Table editor > New table** you can click the same columns yourself:
- `products`: `id` (int8, identity, primary key), `slug` (text, unique), `name` (text), `description` (text), `price` (int4), `category` (text), `emoji` (text), `image_url` (text, nullable), `created_at` (timestamptz, default now()).
- `orders`: `id` (uuid, primary key, default gen_random_uuid()), `customer_name` (text), `email` (text), `phone` (text, nullable), `address` (text), `items` (jsonb), `total` (int4), `created_at` (timestamptz, default now()).

Then turn **Row Level Security** on for both tables and add two policies: "anyone can read products" (SELECT on `products`) and "anyone can place an order" (INSERT on `orders`). **Do not** add a SELECT policy on `orders`. The pasted SQL does all of this in one step, which is why we use it.

## 3. Use your own shop's products
`schema.sql` seeds our coffee products. For your own shop, change the list at the bottom of the file **before** you run it. Or ask your agent:

```text
Open supabase/schema.sql. Replace the 8 seed products with products for my shop:
[[ STORE NAME and WHAT YOU SELL ]]. Use these products and prices (whole numbers, in [[ CURRENCY ]]):
[[ 6-10 PRODUCTS with prices and a short description ]]
Keep the tables, the Row Level Security policies and the "on conflict (slug) do nothing" line exactly as they are.
Also update src/data/products.ts to the same products. Do not change anything else.
```

Already ran the old file? In the SQL Editor run `delete from public.products;`, then paste the new seed `insert` and run it.

## 4. Get your two keys
1. **Project Settings > API** (or the **Connect** button at the top).
2. Copy the **Project URL** and the **Publishable key** (`sb_publishable_...`). The older `anon` key works too.
3. **Never** use the **secret** / `service_role` key in your app. It skips all the rules.

## 5. Connect the app
1. Copy `.env.example` to `.env.local` (Windows: `copy .env.example .env.local`, Mac/Linux: `cp .env.example .env.local`).
2. Paste your values:

```text
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

3. Stop the server and run `npm run dev` again (`.env.local` is read only at start).
4. Open http://localhost:3000. No "Demo data" banner means you are connected.

`.env.local` is ignored by git, so it never goes to GitHub. Check with `git status` before you push.

## How the app reads and writes (by hand)

The connection (`src/lib/supabase.ts`):

```ts
const client = createClient(url, key);
```

Reading products (`src/lib/products.ts`):

```ts
const { data } = await supabase
  .from("products")
  .select("id, slug, name, price")
  .order("id");
```

Saving an order (checkout):

```ts
const id = crypto.randomUUID();
const { error } = await supabase
  .from("orders")
  .insert({ id, customer_name, email, phone, address, items, total });
// no .select() here
```

**Why no `.select()`?** Row Level Security lets the website add orders but not read them. Asking Supabase to return the new row counts as a read, so it fails. The order id is made in the browser so the thank-you page can show it.

Prefer AI? Ask your agent: *"Explain, file by file, how my app reads products from Supabase and saves an order."*

## If something is wrong
| Problem | Fix |
|---|---|
| "Demo data" banner | `.env.local` is missing or has a typo. Restart `npm run dev`. |
| Red error when you run the SQL | Copy the message to your agent: "Fix this SQL error". |
| Order fails to save | Check `.env.local`, restart the server, and make sure the insert has no `.select()`. |
| Can't see orders in your app | Correct. Open **Table editor > orders** in the Supabase dashboard. |
