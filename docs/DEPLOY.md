# Put your shop on the internet (Vercel)

Vercel is made by the same company as Next.js, so a Next.js shop deploys with almost no setup. The free **Hobby** plan is enough for learning and personal projects. Check Vercel's current limits and terms: the Hobby plan is meant for non-commercial use, so a real paying shop needs a paid plan or another host (Netlify and Cloudflare Pages work too).

You need: your shop working on localhost, and a GitHub account.

## 1. Push your shop to your own GitHub repo
1. Check that your keys are safe. Run `git status`. `.env.local` must **not** appear in the list (it is in `.gitignore`).
2. On github.com click **New repository**. Name it after your shop. Do not add a README.
3. In your project folder, point git at your new repo and push. GitHub shows the exact commands on the new repo page ("push an existing repository"). They look like this:

```text
git remote set-url origin https://github.com/YOUR-NAME/YOUR-SHOP.git
git push -u origin main
```

(If you cloned the workshop repo, `origin` still points to ours. The first command changes it to yours. You cannot push to ours.)

## 2. Import it in Vercel
1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New > Project** and pick your shop repo. Vercel detects Next.js by itself. Leave the build settings as they are.

## 3. Add your two environment variables
Open **Environment Variables** on the same screen and add the same two values as in your `.env.local`:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | your Project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | your publishable key (`sb_publishable_...`) |

This is the safe way: the keys live in Vercel, never in GitHub. **Never** add the secret / `service_role` key.

## 4. Deploy
Click **Deploy**. After about a minute you get a public link like `your-shop.vercel.app`. Open it on your phone, place a test order, then check **Supabase > Table editor > orders**.

## If something is wrong
| Problem | Fix |
|---|---|
| "Demo data" banner on the live site | The variables are missing or have a typo. Fix them in **Project Settings > Environment Variables**, then **Deployments > Redeploy**. The `NEXT_PUBLIC_` values are baked in when the site is built, so a change needs a redeploy. |
| Build fails on Vercel | Run `npm run build` on your laptop first. Copy the error to your agent: "Fix this build error". |
| Orders do not save | Same checks as on localhost: the variables, and the insert must not use `.select()`. |
| `git push` is rejected | You are still pointing at the workshop repo. Run the `git remote set-url` command above. |

Every time you push to `main`, Vercel deploys the new version by itself.
