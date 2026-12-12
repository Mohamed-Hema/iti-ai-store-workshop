# Prompt kit: build YOUR store with AI

You will not copy our coffee shop. You will build **your own simple online store** (sneakers, jewellery, books, plants, coffee... your choice).

Each step has two files:
- **`.template.md`**: prompts with blanks like `[[ STORE NAME ]]`. Fill the blanks with your own ideas.
- **`.example.md`**: the same prompt filled in for our example store, **Bean & Byte** (a coffee shop). Look at it when you are stuck.

## The sequence

| Step | What you do | Files |
|---|---|---|
| 0 (optional) | Collect 1-3 screenshots of websites you like | below |
| 1 | Design your screens in Google Stitch. Export them to `docs/design/` | `1-stitch-design.template.md` / `.example.md` |
| 2 | Give the screenshots to your AI agent. It writes your PRD | `2-screenshots-to-prd.template.md` / `.example.md` |
| 3 | Build the store in rounds A to E | `3-build-with-agent.template.md` / `.example.md` |
| 4 | Fix problems and review the result | `4-fix-and-review.md` |

**Database first:** before step 3, set up Supabase with `docs/SUPABASE-SETUP.md` (create the project, run `supabase/schema.sql`, copy your two keys into `.env.local`). It also has the prompt that swaps our coffee products for **your** products.

**Finished? Put it online:** follow `docs/DEPLOY.md` (Vercel, about 5 minutes).

A PRD (Product Requirements Document) is a one-page plan. The agent follows it. Our example is `docs/PRD.md`. Your blank version is `docs/PRD.template.md`.

## Step 0 (optional): reference screenshots

Find 1-3 websites whose look you like. Take a screenshot of each.
- **Windows:** press `Win + Shift + S`, then drag over the page.
- **Mac:** press `Cmd + Shift + 4`, then drag over the page.
- **Whole page:** a "full page screenshot" browser extension, or the browser's own tool. In Chrome or Edge: open DevTools (`F12`), press `Ctrl + Shift + P` (`Cmd + Shift + P` on Mac), type `capture full size screenshot`, press Enter.
- Save them in a folder, for example `docs/references/`. Attach them in Stitch in step 1.

## Which AI agent?

Use any one. The same prompts work in all of them.
- **Google Antigravity (Gemini):** reads `GEMINI.md`.
- **Claude Code:** reads `CLAUDE.md`.
- **Codex:** reads `AGENTS.md`.

All three files hold the same project rules and are already in the project.

## Good habits
- Fill every blank. Delete the `[[ ]]` marks when you paste.
- One round at a time. Check the page at http://localhost:3000.
- Don't accept blindly. Read what the agent says and use the review checklist.
- Ask the agent questions: "why did you do this?"
