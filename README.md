# Bean & Byte: finished reference

This is the **finished reference** version of the workshop project "From Screenshot to Website with AI". The presenter uses it as a fallback; attendees build their own from the `starter` project.

It is a small coffee-shop store: home with product grid and category filter, product page, cart, checkout and a thank-you page. Next.js (App Router, Cache Components) + Tailwind + Supabase.

## Run it

1. `npm install`
2. Optional: create a Supabase project, run `supabase/schema.sql` in the SQL Editor, copy `.env.example` to `.env.local` and fill in your URL and publishable key.
3. `npm run dev` and open http://localhost:3000

Without Supabase the store works with built-in demo data (a "Demo data" notice is shown) but checkout cannot place orders.

## Notes

- Cart: browser `localStorage` key `bean-byte-cart`. No payments, no login, no admin.
- Orders get a client-generated UUID and are inserted without `.select()` because RLS allows inserts only.

## AI agent files and prompts

- `GEMINI.md` holds the project rules for Google Antigravity (Gemini). `CLAUDE.md` has the same rules for Claude Code. Both point to `AGENTS.md` (Next.js version notes).
- All copy-paste prompts for the workshop (Stitch screens, build rounds, fix-it prompts, review checklist) are in [`docs/WORKSHOP-PROMPTS.md`](docs/WORKSHOP-PROMPTS.md).
