# Website Rebuild v1: build report (2026-12-19)

Source: _Claude Code Handoff: promdipreneur.com Website Rebuild (v1)_, 19 Dec 2026.
Branch: `claude/manual-to-ai-rebuild` (preview only; production branch `feature/website-v2` untouched).

## Acceptance checklist (§10)

| Item                                                                                     | Status                                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nav: Manual → AI, AI LEAP, Our Work, About, Beyond ChatGPT button, small check-up link   | Done (e2e)                                                                                                                                                                                                                                |
| No SalesAssist, Digital Store, ebook pop-up or ₱ prices in the linked site               | Done. Legacy pages load, are `noindex` (meta + `X-Robots-Tag`) and are out of sitemap.xml (e2e)                                                                                                                                           |
| `/business-improvement` 301 → `/manual-to-ai`; `/go/dst_beyond_chatgpt` works            | Done (e2e)                                                                                                                                                                                                                                |
| Journey diagrams in HTML/CSS, stacked on mobile, text equivalents                        | Done (e2e: figcaption summary, vertical stacking at 390px)                                                                                                                                                                                |
| Seminar form: required fields, honeypot, consent, thank-you state, wired or blocked      | Done. Wired to a Google Sheet through Apps Script (GHL removed 2026-12-19); **switched OFF** until `SEMINAR_SHEET_URL` + `SHEET_SHARED_TOKEN` are set in Netlify. Off = honest "not sent" message with email/Messenger (e2e + unit tests) |
| `/diagnostic` booking                                                                    | GHL calendar removed. Google Calendar appointment schedule embeds once Allan sends the booking link; until then the page shows the email request form (e2e)                                                                               |
| Own title, description, OG image, canonical per page; valid JSON-LD                      | Done. Organization on every page, Service on program pages, no rating schema (e2e)                                                                                                                                                        |
| Logo unaltered; colours and fonts per §6                                                 | Done. Official files only; Montserrat + Inter; new tokens in `CustomStyles.astro`                                                                                                                                                         |
| Guardrails §9 (search: guarantee, certified, since 2017, ₱, BASA, SalesAssist, old name) | Pass. Only hit: "Results are never guaranteed." on `/manual-to-ai`, which §5.3 requires                                                                                                                                                   |
| Lighthouse mobile ≥ 90 (/, /beyond-chatgpt, /manual-to-ai, /ai-leap)                     | 99 / 100 / 100 / 100 on all four (local production build)                                                                                                                                                                                 |
| Preview URL + TODO list sent to Allan                                                    | See below                                                                                                                                                                                                                                 |

QA run (after the Google swap): `npm run check` 0 errors · `npm run check:brand` all PASS · `npm run test:api` 28/28 · `node scripts/qa/e2e.mjs` 90/90 (includes axe WCAG 2.2 AA on every page at 1280px and 390px).

## Open items for Allan (`[TODO: Allan]`)

1. **Seminar form go-live:** follow `docs/GOOGLE_SETUP.md` Part B (sheet + Apps Script + two Netlify settings). Every answer lands as one sheet row plus an email alert to admin@.
2. Hero photo (corporate setting). Until then the hero shows the journey graphic, built in HTML.
3. Whether `/products` (Digital Store) stays reachable at all. Today it is live, unlinked and `noindex`.
4. Permission to show the Payroll SME case study (built, hidden: `SHOW_PAYROLL` in `src/pages/our-work.astro`).
5. **Check-up booking:** create the Google Calendar appointment schedule (`docs/GOOGLE_SETUP.md` Part A) and send Claude the booking-page link.
6. Trademark check for "AI LEAP" and "Beyond ChatGPT" (IPOPHL). The footer OpenAI note is in place.

## Decisions to confirm

- **Our Work:** only the §5.5 cases are shown (guardrail 5). K-Egg, the Digital Store, the kits and the other SME projects were removed from this page; they remain on the portfolio.
- **Colours:** the new §6 palette replaces the older brand-standard greens (#004C25 / #18B957) across the site, legacy pages included.
- **5LINX figure:** written as "4.5 million pesos" (no ₱ sign), labelled founder-reported gross sales, not profit.
- **Sticky phone bar:** now "Message us" + "Book Beyond ChatGPT" (not a popup).
- **/contact** and **/resources** are not in the new sitemap, so they are treated as legacy pages (live, unlinked, `noindex`).

## GoHighLevel removed (Allan, 2026-12-19)

On this branch only (live site untouched). Removed: `server/ghl.ts`, the GHL calendar embed and its CSP entry, the
contact form's CRM sync, the GHL path of the legacy guide form (now parked, always "not open yet"), GHL wording in the
privacy policy. Added: `server/sheets.ts` (server-side Apps Script proxy; success only on `{"ok":true}`),
`apps-script/seminar-requests.gs`, `docs/GOOGLE_SETUP.md`. Outbound links to GHL-hosted sites (shop, kits, payroll,
Fresh Start) are plain links, not integrations, and stay.

## Went live (Allan, 2026-12-19: "replace the old site … booking forms will be created later")

Merged into `feature/website-v2` (production). Until Google is connected, the seminar request and the check-up use an
email/Messenger card (`src/components/m2a/RequestByEmail.astro`): it opens the visitor's email app with a short
template to admin@. To switch on the online form: finish `docs/GOOGLE_SETUP.md` Part B and also set
`PUBLIC_SEMINAR_FORM_LIVE=1` in Netlify (Builds scope), then redeploy. To switch on booking: send Claude the Google
booking link (Part A). QA: default build 87/87, form-on build 90/90.

## Old pages removed (Allan, 2026-12-19: "main website will only show our hero product")

`/salesassist`, `/products`, `/resources` (+ free ebook pages) and `/contact` were deleted from the main site and
redirect: `/products` → shop.promdipreneur.com/products-list (302), `/salesassist` and `/growth-services` → Home (302,
temporary until SalesAssist gets its own subdomain), `/resources/*` and `/free-guide/*` → Home (301), `/contact` →
`/diagnostic` (301). The inquiry and guide API functions stay deployed but nothing links to them.
