# Connecting the "Request a call back" form

This guide gets enquiries from the contact form on abvip.co.uk into the **info@abvip.co.uk** inbox. It covers hosting on **Vercel** and on **Cloudflare**. Pick one host. You don't need both.

The code is already in the project. You only need to create a few accounts, set one secret, and deploy.

---

## How it works

```
Visitor fills in the form
        │  POST /api/contact  (JSON)
        ▼
Small server function on your host        ← checks the data, blocks spam
  • Vercel:      api/contact.ts
  • Cloudflare:  worker/index.ts  (or functions/api/contact.ts on Pages)
        │  HTTPS
        ▼
Resend (email sending service)
        │
        ▼
info@abvip.co.uk   ← press Reply to answer the enquirer directly
```

| File | What it does |
|---|---|
| `server/contact.ts` | The actual logic, shared by both hosts: validation, spam check, the email itself |
| `api/contact.ts` | Vercel adapter (Vercel runs every file in `/api` as a function) |
| `worker/index.ts` + `wrangler.jsonc` | Cloudflare Workers adapter and config |
| `functions/api/contact.ts` | Cloudflare **Pages** adapter (only if you use Pages, not Workers) |
| `vercel.json` / `client/public/_headers` | Clean URLs, caching and security headers for each host |
| `client/src/components/ContactForm.tsx` | The form on the page; it posts to `/api/contact` |

What the function already does for you:

- Accepts **POST only**, and only from your own website (other sites can't post to it).
- Checks the fields: a name, plus a valid phone number or email. Long inputs are rejected.
- Blocks simple spam bots with a hidden "honeypot" field.
- Sends a tidy email with the subject *"Call back request: Close protection, Jane Smith"*. If the visitor gave an email address, **Reply** goes straight to them.
- If anything fails, the visitor sees an error message with the phone number, so no enquiry is silently lost.

---

## Step 1: set up Resend (needed for both hosts)

Resend is the service that actually sends the email. Its free plan is plenty for a contact form (check resend.com/pricing for current limits).

1. Sign up at **https://resend.com**.
2. **Add your domain:** go to **Domains**, click **Add Domain** and enter `abvip.co.uk`.
3. **Add the DNS records** Resend shows you (SPF, DKIM and an MX record, usually on a `send.` subdomain) at wherever the domain's DNS is managed: Cloudflare, GoDaddy, 123-reg and so on.
   - Copy and paste them exactly. Don't add `.abvip.co.uk` to the host name if your DNS provider adds it automatically.
   - These records **don't affect your existing email** at info@abvip.co.uk. They only allow Resend to send *as* the domain.
4. Click **Verify DNS Records**. It usually takes a few minutes, occasionally a few hours.
5. **Create an API key:** go to **API Keys** and click **Create API Key**.
   - Permission: **Sending access**
   - Domain: `abvip.co.uk`
   - Copy the key (it starts with `re_`). **You'll only see it once.** Keep it somewhere safe, like a password manager.

> **Testing before the domain is verified?** Resend only lets `onboarding@resend.dev` send to the email address you signed up with. You can temporarily set `CONTACT_FROM` to `Test <onboarding@resend.dev>` and `CONTACT_TO` to your own sign-up address. Switch back once the domain is verified.

### Settings the function reads

| Name | Required | Value | Secret? |
|---|---|---|---|
| `RESEND_API_KEY` | **Yes** | The `re_…` key from step 5 | **Yes. Never put it in the code or in git.** |
| `CONTACT_TO` | No | Where enquiries go. Default `info@abvip.co.uk`. Separate several addresses with commas. | No |
| `CONTACT_FROM` | No | Sender. Must be on the verified domain. Default `AB VIP Website <website@abvip.co.uk>` | No |
| `ALLOWED_ORIGINS` | No | Extra lock: only these sites may post, e.g. `https://www.abvip.co.uk,https://abvip.co.uk`. If you leave it empty, the function only accepts posts from the site it's running on, which is usually all you need. | No |

The address `website@abvip.co.uk` doesn't need to be a real mailbox. It's only the sender name on the notification.

---

## Step 2, option A: Vercel

### First deploy

1. Push the project to GitHub (the `redesign` branch, or merge it into `master` first).
2. On **https://vercel.com**, click **Add New… → Project**, import the GitHub repo and click **Deploy**.
   `vercel.json` already sets everything up: build command `npm run build`, output folder `dist`, Vite framework, clean URLs. Leave the defaults.
3. Vercel automatically finds `api/contact.ts` and turns it into the `/api/contact` function.

### Add the secret

1. Open the project and go to **Settings → Environment Variables**.
2. Add `RESEND_API_KEY` with your `re_…` key. Tick **Production** and **Preview**. If Vercel offers a "Sensitive" option, turn it on.
3. Optional: add `CONTACT_TO`, `CONTACT_FROM`, and `ALLOWED_ORIGINS` (Production only, otherwise preview links get blocked).
4. **Redeploy:** go to **Deployments**, open the latest one, click **⋯** and choose **Redeploy**. New variables only apply to new deployments.

### Connect the domain

1. Go to **Settings → Domains** and add `www.abvip.co.uk` and `abvip.co.uk`.
2. Set `abvip.co.uk` to **redirect to** `www.abvip.co.uk`, because the site's canonical address is the www version.
3. Add the DNS records Vercel shows at your DNS provider.

### Command-line alternative

```bash
npm i -g vercel
vercel link                       # connect this folder to the Vercel project
vercel env add RESEND_API_KEY     # paste the key when asked; choose Production + Preview
vercel --prod                     # deploy
```

### Where to look if something's wrong

Open the project and go to **Logs** (filter on `/api/contact`). Any problem appears as a line starting with `contact:`.

---

## Step 2, option B: Cloudflare Workers (recommended on Cloudflare)

Cloudflare now recommends **Workers with static assets** for new sites. The project is set up for this in `wrangler.jsonc`: one Worker serves the website files and handles `/api/contact`.

### First deploy (from GitHub, deploys automatically on every push)

1. Push the project to GitHub.
2. In the Cloudflare dashboard, go to **Workers & Pages → Create → Import a repository**, pick the repo, and use these settings:
   - **Project name:** `abvip-website`. It must match `"name"` in `wrangler.jsonc`.
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy` (the default)
3. Save and deploy. The site appears on a `…workers.dev` address.

### Add the secret

In the dashboard, open the Worker and go to **Settings → Variables and Secrets → Add**. Choose type **Secret**, name it `RESEND_API_KEY`, paste the key and click **Deploy**.

Or from your computer:

```bash
npx wrangler login
npx wrangler secret put RESEND_API_KEY   # paste the key when asked
```

> **Important:** put plain (non-secret) settings in `wrangler.jsonc` under `"vars"`, **not** in the dashboard. `CONTACT_TO` and `CONTACT_FROM` are already there. Every deploy resets plain dashboard variables to whatever `wrangler.jsonc` says. **Secrets are kept.**

### Connect the domain

The domain's DNS needs to be on Cloudflare for this.

1. Open the Worker and go to **Settings → Domains & Routes → Add → Custom domain**. Add `www.abvip.co.uk`, and `abvip.co.uk` too if you like.
2. Redirect `abvip.co.uk` to `https://www.abvip.co.uk`: go to **Rules → Redirect Rules** for the domain and choose the "Redirect from root to www" template.

### Deploy from your computer instead of GitHub

```bash
npm install
npm run deploy:cloudflare     # builds, then runs wrangler deploy
```

### Where to look if something's wrong

Open the Worker and go to **Observability → Logs**, or run `npx wrangler tail` while you submit the form.

---

## Step 2, option C: Cloudflare Pages (only if the site is already a Pages project)

1. In the Pages project, go to **Settings → Build** and use:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
2. Pages finds the `functions/` folder automatically, so `functions/api/contact.ts` becomes `/api/contact`.
3. Go to **Settings → Variables and Secrets** and add `RESEND_API_KEY` as **Secret** for Production (and Preview). Add `CONTACT_TO` and `CONTACT_FROM` there too if you want to change the defaults.
4. Retry or redeploy the latest deployment so the variables take effect.
5. `wrangler.jsonc` is only for Workers. If the Pages build complains about it, delete the file in the Pages branch.

---

## Step 3: test it

1. Open the live site, go to **Contact**, enter a name and **your own email address**, and click **Request a call back**.
2. You should see *"Thanks, we'll call you back shortly."*
3. Check info@abvip.co.uk, including the spam folder for the first one. Press **Reply** to check it goes to the address you entered.

Quick test from a terminal. Replace the address with yours:

```bash
curl -i -X POST https://www.abvip.co.uk/api/contact \
  -H "Origin: https://www.abvip.co.uk" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","contact":"you@example.com","service":"Close protection","message":"Test from curl"}'
# Expect: HTTP 200 and {"ok":true}
```

## Test on your own computer before deploying (optional)

- **Cloudflare:** create a file called `.dev.vars` in the project folder containing `RESEND_API_KEY=re_…`, then run `npm run dev:cloudflare` and open http://localhost:8787. (`.dev.vars` is git-ignored.)
- **Vercel:** run `vercel env pull .env.local`, then `vercel dev`.
- Plain `npm run dev` / `npm run preview` has **no** `/api/contact`, so the form shows its error message there. That's expected.

---

## Troubleshooting

| What you see | Likely cause and fix |
|---|---|
| Form says *"Sorry, your request could not be sent"* | Check the host's logs for a `contact:` line, then see the rows below. |
| Log: `RESEND_API_KEY is not set` (HTTP 500) | The secret is missing, or you didn't redeploy after adding it. |
| HTTP 403 `Forbidden` | `ALLOWED_ORIGINS` doesn't include the address you're on (www vs non-www, or a preview URL). Fix the value or remove the variable. |
| Log: `Resend error 403` | The sender isn't on a verified domain. Finish domain verification, or check `CONTACT_FROM` uses `@abvip.co.uk`. |
| Log: `Resend error 401` | Wrong or deleted API key. Create a new one and update the secret. |
| `/api/contact` returns 404 | The function wasn't deployed. Vercel: check `api/contact.ts` is in the repo. Cloudflare Workers: check `run_worker_first` in `wrangler.jsonc`. Pages: check the `functions/` folder is in the repo. |
| Clicking the button opens the visitor's email app | `VITE_FORM_ENDPOINT` is set to `mailto` in the host's build settings. Remove it and redeploy. |
| Emails arrive but go to spam | Make sure all of Resend's DNS records show as verified. Adding a DMARC record (Resend suggests one on the Records tab) also helps. |

## Optional upgrades

- **Stronger spam protection:** add Cloudflare Turnstile (free, works on Vercel too) if bots start getting past the honeypot.
- **Confirmation email to the visitor:** possible with one more Resend call in `server/contact.ts`. Only add it if you want visitors to receive an email from the firm.
- **Keep a copy of every enquiry:** add a second recipient in `CONTACT_TO`, e.g. `info@abvip.co.uk,owner@example.com`.

## Security notes

- The Resend key lives **only** in the host's secret settings. Never commit it, and never in a `VITE_…` variable: anything starting with `VITE_` is published in the website's JavaScript.
- `.dev.vars`, `.env.local`, `.vercel` and `.wrangler` are git-ignored.
- If the key ever leaks, delete it in Resend under **API Keys** and create a new one. Nothing else needs to change.
