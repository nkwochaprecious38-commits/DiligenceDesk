# Reference audit (hebbia.com) → DiligenceDesk implementation checklist

Audited from the live HTML/CSS of: `/`, `/product`, `/platform`, `/max`, `/matrix`, `/integrations`, `/investing`, `/investment-banking`, `/legal`, `/corporate-finance-strategy`, `/customers`, `/security`, `/about`, `/careers`, `/resources`, `/blog`, `/partnerships`, `/demo`. Authenticated app screens were not accessible and were not bypassed.

## Design system extracted (CSS variables)
Dark `#0E0B0B` / `#171717` / `#1F1F1F`; light `#fff`; sand `#EEECDD`; pale blue `#DEEFFF`; accent `#465BFF` (hover `#3043E0`); 4px-radius buttons; hairline borders `~1px #1F1F1F`; serif display headings + grotesque sans body; gutter ≈ 68px at 1440; breakpoints 30/40/57.5/60/70/76em.

## Page map
| Reference | DiligenceDesk | Status |
|---|---|---|
| `/` (hero → logo wall → bento → stats → quote → carousel → compliance → CTA → footer) | `/` | ✅ same 9-section order |
| `/product` | `/product` | ✅ |
| `/max` | `/analyst` | ✅ (honest feature set) |
| `/matrix` | `/grid` | ✅ |
| `/integrations` (directory, search, sort, partner form) | `/integrations` | ✅ working search/sort/form |
| `/platform` | `/platform` | ✅ (roadmap labeled Planned) |
| `/investing`, `/investment-banking`, `/legal`, `/corporate-finance-strategy` | same paths | ✅ hero · 3-column list · 6 use cases · statement · security · CTA |
| `/customers` | `/customers` | ✅ (illustrative workflows, no fake logos/quotes) |
| `/security` | `/security` | ✅ |
| `/about` | `/about` | ✅ (timeline, story, stats, values, CTA) |
| `/careers` | `/careers` | ✅ (no fabricated roles; intro form) |
| `/blog`, `/resources` (+ articles) | same paths + `[slug]` | ✅ category filters |
| `/partnerships`, `/demo` | `/partnerships`, `/contact` | ✅ working forms (stored in Supabase) |
| `/privacy /dpa /fair-use /terms-of-service` | same | ✅ templates |
| — (no pricing on reference) | `/pricing` | ➕ added per requirements |
| sign-in | `/login /signup /forgot-password /reset-password` | ✅ |
| authenticated app | `/app/*` | ✅ |
| Footer: 6 columns + oversized wordmark | `Footer` | ✅ |
| Nav: Product ▾ Solutions ▾ Customers Security Company ▾ + Sign in + CTA; mobile drawer | `Nav` | ✅ |
