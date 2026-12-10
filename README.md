# Bean & Byte: workshop starter

A Next.js + Supabase starter for the workshop "From Screenshot to Website with AI". It only has a connection-check page; you build the store from your Stitch design.

## Setup

1. Install packages: `npm install`
2. Create a free project at [supabase.com](https://supabase.com).
3. In Supabase open **SQL Editor**, paste the contents of `supabase/schema.sql` and click **Run**.
4. Copy `.env.example` to `.env.local` and fill in your project URL and publishable key (Project Settings -> API).
5. Start the app: `npm run dev`, then open http://localhost:3000

Without step 2-4 the app still works with built-in demo data (you will see a "Demo data" notice).

Next: put your Stitch screenshots in `docs/design/` and follow `docs/PRD.md`.

## Stuck? See the finished version

The complete store is on the `final` branch:

```bash
git fetch origin final
git switch final
```

Or copy one file from it without switching: `git checkout origin/final -- src/app/cart/page.tsx`


## AI agent files and prompts

- `GEMINI.md` holds the project rules for Google Antigravity (Gemini). `CLAUDE.md` has the same rules for Claude Code. Both point to `AGENTS.md` (Next.js version notes).
- All copy-paste prompts for the workshop (Stitch screens, build rounds, fix-it prompts, review checklist) are in [`docs/WORKSHOP-PROMPTS.md`](docs/WORKSHOP-PROMPTS.md).
