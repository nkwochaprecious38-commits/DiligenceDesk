# DiligenceDesk

AI workspace for deal diligence: upload documents, ask questions, and get answers **cited to the exact passage**.
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Supabase (Auth, Postgres, Storage, RLS) · Gemini API · Stripe Payment Links.

## What is in the box

| Area | Pages / modules |
|---|---|
| Public site | Home, Product, Analyst, Grid, Sources (integrations), Platform, Pricing, Investing, Banking, Legal, Corporate, Customers, Security, About, Careers, Blog (+6 posts), Resources (+6 guides), Contact, Partnerships, Privacy, Terms, DPA, Fair Use |
| Auth | Sign up, Sign in, Sign out, Forgot / Reset password, protected `/app/*` routes (middleware), session refresh |
| App | Dashboard (usage chart), Projects, Project workspace (Files · Analyst · Grid · Reports), Usage, Billing, Notifications, Settings |
| AI | `/api/ask` (cited Q&A), `/api/grid/cell` (per-document extraction), `/api/reports` (memo) — structured JSON output, zod validation, quote verification against the source text |
| Payments | Stripe Payment Links ($47 / $57 / $97) + signature-verified webhook `/api/stripe/webhook` |

## 1. Prerequisites
* Node.js 20+ (`.nvmrc` included)
* A Supabase project
* A Google AI Studio (Gemini) API key
* Stripe Payment Links (test or live)

## 2. Local setup
```bash
npm install
cp .env.example .env.local      # then fill in values (see table below)
npm run dev                      # http://localhost:3000
```

## 3. Supabase setup (required once)
1. **SQL Editor → run `supabase/migrations/0001_init.sql`.** It is idempotent and namespaced: every table/function/bucket is prefixed `dd_` / `dd-`, so it can live next to other apps in the same project and never alters tables, triggers or buckets it did not create.
2. **Authentication → URL Configuration:** set *Site URL* to your domain and add `https://YOUR_DOMAIN/auth/callback` (and `http://localhost:3000/auth/callback`) to *Redirect URLs*. Password-reset links need this.
3. **Authentication → Providers → Email:** sign-in works with email + password. Email confirmation can stay off (instant sign-in) or be turned on (the sign-up form handles both).
4. **Recommended:** configure custom SMTP (Authentication → SMTP). Supabase's built-in mailer is heavily rate-limited, which affects password-reset emails.
5. Copy the **service_role** key (Project Settings → API) into `SUPABASE_SERVICE_ROLE_KEY` — used only by the Stripe webhook, never sent to the browser.

## 4. Environment variables
| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | build + runtime | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | build + runtime | Supabase anon (public) key |
| `NEXT_PUBLIC_SITE_URL` | build | Canonical URL (sitemap, metadata) |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER` / `_PROFESSIONAL` / `_FIRM` | build | Stripe Payment Links for $47 / $57 / $97 (defaults to the supplied test links) |
| `SUPABASE_SERVICE_ROLE_KEY` | runtime, **secret** | Lets the Stripe webhook activate plans |
| `STRIPE_WEBHOOK_SECRET` | runtime, **secret** | Verifies webhook signatures (`whsec_…`) |
| `GEMINI_API_KEY` | runtime, **secret** | Enables all AI features. Without it the UI says AI is not configured |
| `GEMINI_MODEL` | runtime | Default `gemini-2.5-flash` |
| `GEMINI_API_BASE` | runtime | Optional override (used by tests) |

`NEXT_PUBLIC_*` values are inlined **at build time** — set them before running `npm run build`. Never commit `.env.local`.

## 5. Stripe setup
1. For each Payment Link: **After payment → redirect to** `https://YOUR_DOMAIN/app/billing?checkout=success`.
2. **Developers → Webhooks → Add endpoint** `https://YOUR_DOMAIN/api/stripe/webhook`, events: `checkout.session.completed`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.deleted`. Put the signing secret in `STRIPE_WEBHOOK_SECRET`. (Test-mode and live-mode endpoints have different secrets.)
3. The app appends `client_reference_id` (the user id) and `prefilled_email` to the link so the payment is tied to the account. **A plan is activated only when the verified webhook arrives** — never from the browser redirect.
4. The plan is matched by amount ($47 → Starter, $57 → Professional, $97 → Firm). If you add taxes/discounts, update `amountCents` in `src/lib/plans.ts` or match on Payment Link id.

## 6. Deploying to Hostinger (Node.js hosting)
Requires a Hostinger plan with **Node.js Web Apps** (Business / Cloud). Shared "PHP-only" plans cannot run Next.js.
1. hPanel → **Websites → Add website → Node.js Apps → Import Git repository**, choose this repo (`main`).
2. Framework preset **Next.js**, Node **20.x**, install `npm install`, build `npm run build`, start `npm start` (the script honours `PORT`).
3. Add every variable from the table above in the **Environment variables** section **before the first build**.
4. Attach your domain, enable SSL, then complete steps 3 (Supabase URLs) and 5 (Stripe webhook) with the live domain.
5. Verify: open `https://YOUR_DOMAIN/api/health` — it reports (booleans only) whether Supabase, AI and the webhook are configured.

Vercel also works unchanged (import the repo, add the same variables).

## 7. Testing
`npm run lint` (type-check) · `npm run build`.
End-to-end tests run against a mock Supabase + Gemini (`tests/mock-backend.mjs`) so they need no credentials:
```bash
npm run test:mock &                                  # mock backend on :54321/:54322
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321 NEXT_PUBLIC_SUPABASE_ANON_KEY=anon \
GEMINI_API_KEY=test GEMINI_API_BASE=http://localhost:54322 \
SUPABASE_SERVICE_ROLE_KEY=SERVICE-ROLE STRIPE_WEBHOOK_SECRET=whsec_testsecret npm run dev -- -p 3200 &
npm i -D playwright && npm run test:e2e
```
The SQL migration was additionally executed against a scratch PostgreSQL 16 with Supabase-style stubs to verify RLS isolation, plan-tamper protection and the credit function.

See `docs/ASSUMPTIONS.md` for product decisions and known limitations, and `docs/REFERENCE-AUDIT.md` for the page inventory and checklist.
