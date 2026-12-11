-- Bean & Byte: database setup.
-- Run this ONCE in Supabase -> SQL Editor (paste, then click "Run").
-- It is safe to run again: it will not duplicate anything.

-- 1. Tables ---------------------------------------------------------------
create table if not exists public.products (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  description text not null,
  price integer not null check (price >= 0),   -- whole Egyptian pounds (EGP)
  category text not null,
  emoji text not null,
  image_url text,                              -- optional; emoji is used when empty
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  email text not null,
  phone text,
  address text not null,
  items jsonb not null,                        -- [{slug, name, price, quantity}]
  total integer not null check (total >= 0),   -- whole EGP
  created_at timestamptz not null default now()
);

-- 2. Row Level Security ---------------------------------------------------
-- Visitors (anon + authenticated) can read products and place orders.
-- Nobody can read, change or delete orders from the website.
alter table public.products enable row level security;
alter table public.orders enable row level security;

drop policy if exists "Anyone can read products" on public.products;
create policy "Anyone can read products"
  on public.products for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can place an order" on public.orders;
create policy "Anyone can place an order"
  on public.orders for insert
  to anon, authenticated
  with check (true);

-- 3. Seed products --------------------------------------------------------
insert into public.products (slug, name, description, price, category, emoji, image_url) values
  ('espresso', 'Espresso', 'A short, strong shot with a thick golden crema.', 45, 'Coffee', '☕', '/images/espresso.webp'),
  ('flat-white', 'Flat White', 'Silky steamed milk over a double espresso.', 75, 'Coffee', '🥛', '/images/flat-white.webp'),
  ('iced-latte', 'Iced Latte', 'Cold milk, ice and espresso. Smooth and refreshing.', 85, 'Coffee', '🧊', '/images/iced-latte.webp'),
  ('spanish-latte', 'Spanish Latte', 'Espresso and milk sweetened with condensed milk.', 95, 'Coffee', '🍯', '/images/spanish-latte.webp'),
  ('matcha-latte', 'Matcha Latte', 'Ceremonial-style matcha whisked with warm milk.', 110, 'Tea', '🍵', '/images/matcha-latte.webp'),
  ('butter-croissant', 'Butter Croissant', 'Flaky, golden and baked fresh every morning.', 60, 'Bakery', '🥐', '/images/butter-croissant.webp'),
  ('chocolate-cookie', 'Chocolate Cookie', 'Soft in the middle, packed with dark chocolate chunks.', 40, 'Bakery', '🍪', '/images/chocolate-cookie.webp'),
  ('house-beans', 'House Beans 250g', 'Our signature medium roast, whole beans, 250g bag.', 320, 'Beans', '🫘', '/images/house-beans.webp')
on conflict (slug) do nothing;

-- 4. Product photos --------------------------------------------------------
-- For databases seeded before the photos existed: fill in empty image_url
-- values with the local photos in public/images/. Never overwrites your own.
update public.products set image_url = '/images/' || slug || '.webp'
where image_url is null
  and slug in ('espresso','flat-white','iced-latte','spanish-latte','matcha-latte','butter-croissant','chocolate-cookie','house-beans');
