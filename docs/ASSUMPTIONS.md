# Assumptions & known limitations

## Decisions made on your behalf (change in `src/lib/plans.ts`)
* **Billing period:** $47 / $57 / $97 are treated as **monthly**. Plan names: Starter / Professional / Firm; a free **Trial** is added.
* **Limits per plan:** credits 25 / 400 / 1,000 / 3,000, projects 1 / 5 / 20 / 100, docs per project 5 / 25 / 75 / 200. Memo Reports require Professional or Firm. Credit cost: Analyst question 1, Grid cell 1, Report 5.
* **"Remove demos / mock-ups":** all "Request demo" CTAs became **Get started** (→ sign-up) with **Sign in** alongside; no product screenshots, fake dashboards, sample data tables, fake logos, testimonials or customer stories are shown. Decorative artwork is original SVG.
* **Honesty over fidelity where the reference makes claims we cannot back:** the reference's customer logos, quotes, AUM/usage stats and SOC 2 / ISO badges were replaced with truthful equivalents (design principles, capability facts, security practices). The Sources and Platform pages label anything not built yet as **Planned**.
* **Fonts:** the reference uses licensed fonts (Selecta, Edict Display). Closest open fonts are used: Instrument Sans + Cormorant Garamond.

## Not implemented / limitations
* **Gemini API key was not supplied**, so AI endpoints are inactive until `GEMINI_API_KEY` is set. They were verified against a mock Gemini server only, never the live API.
* No OCR: scanned PDFs without a text layer are rejected with a clear message. No XLSX/PPTX parsing yet.
* Very large projects: context is limited (~380k characters per request); beyond that the most relevant chunks are selected by keyword scoring and the answer says so.
* Stripe: plan changes need the webhook configured. Cancelling / payment-method changes are handled in Stripe (no billing portal link was supplied).
* Account self-deletion is not in the UI (contact form instead): it needs the service-role key.
* The reference's authenticated product UI, hover/animation details driven by its private JS, and its video/3D assets could not be reproduced; equivalents were built in CSS/SVG.
* Legal pages are templates and must be reviewed by counsel.
