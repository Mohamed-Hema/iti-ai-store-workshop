# Bean & Byte: workshop starter

A Next.js + Supabase starter for the workshop "From Screenshot to PRD with AI". It only has a connection-check page; you build the store from your Stitch design.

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

## Workshop slides

The slides from the workshop (PDF): [docs/slides/From-Screenshot-to-PRD-with-AI.pdf](docs/slides/From-Screenshot-to-PRD-with-AI.pdf)

