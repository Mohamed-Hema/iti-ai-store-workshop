# Step 2: Screenshots to PRD

Now your AI agent turns your screenshots and your ideas into a PRD (a one-page plan).

Before you start:
- Your screenshots are in `docs/design/` (`01-home.png` to `05-thank-you.png`).
- Open this project folder in your agent (Antigravity, Claude Code or Codex).
- Attach the screenshots in the agent, and also write their file paths in the prompt.

## Prompt (fill the blanks)

```text
Look at all the screenshots in docs/design/ and read my notes below. Then write docs/PRD.md for my store. Use docs/PRD.template.md as the structure. Keep it to about 1-2 screens of text.

My store in one sentence: [[ MY STORE IN ONE SENTENCE ]]

Must-have features:
[[ MUST-HAVE FEATURES ]]

Nice-to-have (put these in a separate list, not in the acceptance criteria):
[[ NICE-TO-HAVE ]]

Out of scope (do not build):
[[ OUT OF SCOPE ]]

My products: [[ MY PRODUCTS (or "use the ones in the screenshots") ]]

Before you write anything, ask me up to 5 short questions about anything unclear. Wait for my answers.

When the PRD is done, also:
1. Update the seed data in supabase/schema.sql to my products.
2. Update src/data/products.ts (the demo data) to the same products.
3. Update the store name, currency and categories wherever they appear, but do not change how the cart, checkout or Supabase code works.
Do not build the pages yet. Show me the PRD first.
```

## After the agent answers
- Read the PRD. Is every page there? Does it match the screenshots?
- Fix it by chatting: "add X", "remove Y".
- Remember: the PRD wins on behaviour, the screenshots win on look.
- Run the new seed SQL in the Supabase SQL Editor (if you changed `supabase/schema.sql`).

Next: `3-build-with-agent.template.md`.
