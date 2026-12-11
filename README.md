# Bean & Byte: finished reference

This is the **finished reference** version of the workshop project "From Screenshot to PRD with AI". The presenter uses it as a fallback; attendees build their own from the `starter` project.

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

- `GEMINI.md` holds the project rules for Google Antigravity (Gemini). `CLAUDE.md` has the same rules for Claude Code, and `AGENTS.md` for Codex. Both point to `AGENTS.md` (Next.js version notes).
- The prompt kit (templates and examples) is in [`docs/prompts/`](docs/prompts/README.md). The old file [`docs/WORKSHOP-PROMPTS.md`](docs/WORKSHOP-PROMPTS.md) now points there.

## Prompt kit

Do not copy our coffee shop. Build **your own store** with the prompt kit in [`docs/prompts/`](docs/prompts/README.md). Each step has a template with blanks (`[[ LIKE THIS ]]`) and a filled example for Bean & Byte.

1. (Optional) Collect 1-3 screenshots of sites you like.
2. Design your screens in Google Stitch. Export them to `docs/design/`.
3. Give the screenshots to your AI agent. It writes your PRD from `docs/PRD.template.md`.
4. Build in rounds A to E with the agent.
5. Fix problems and review the result.

Agents: Antigravity (Gemini) reads `GEMINI.md`, Claude Code reads `CLAUDE.md`, Codex reads `AGENTS.md`. Same prompts work in all.
