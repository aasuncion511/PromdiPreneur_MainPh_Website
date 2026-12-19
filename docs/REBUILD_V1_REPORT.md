# Website Rebuild v1: build report (2026-12-19)

Source: _Claude Code Handoff: promdipreneur.com Website Rebuild (v1)_, 19 Dec 2026.
Branch: `claude/manual-to-ai-rebuild` (preview only; production branch `feature/website-v2` untouched).

## Acceptance checklist (§10)

| Item                                                                                       | Status                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nav: Manual → AI, AI LEAP, Our Work, About, Beyond ChatGPT button, small check-up link     | Done (e2e)                                                                                                                                                                                      |
| No SalesAssist, Digital Store, ebook pop-up or ₱ prices in the linked site                 | Done. Legacy pages load, are `noindex` (meta + `X-Robots-Tag`) and are out of sitemap.xml (e2e)                                                                                                 |
| `/business-improvement` 301 → `/manual-to-ai`; `/go/dst_beyond_chatgpt` works              | Done (e2e)                                                                                                                                                                                      |
| Journey diagrams in HTML/CSS, stacked on mobile, text equivalents                          | Done (e2e: figcaption summary, vertical stacking at 390px)                                                                                                                                      |
| Seminar form: required fields, honeypot, consent, thank-you state, wired to GHL or blocked | Done. Wired to GHL through the existing server token; **switched OFF** until `SEMINAR_ACTIVE=true` is set in Netlify. Off = honest "not sent" message with email/Messenger (e2e + 7 unit tests) |
| `/diagnostic` calendar still loads; fallback link works                                    | Embed and fallback unchanged. The calendar host is blocked from the build container, so the iframe itself was not loaded here                                                                   |
| Own title, description, OG image, canonical per page; valid JSON-LD                        | Done. Organization on every page, Service on program pages, no rating schema (e2e)                                                                                                              |
| Logo unaltered; colours and fonts per §6                                                   | Done. Official files only; Montserrat + Inter; new tokens in `CustomStyles.astro`                                                                                                               |
| Guardrails §9 (search: guarantee, certified, since 2017, ₱, BASA, SalesAssist, old name)   | Pass. Only hit: "Results are never guaranteed." on `/manual-to-ai`, which §5.3 requires                                                                                                         |
| Lighthouse mobile ≥ 90 (/, /beyond-chatgpt, /manual-to-ai, /ai-leap)                       | 99 / 100 / 100 / 100 on all four (local production build)                                                                                                                                       |
| Preview URL + TODO list sent to Allan                                                      | See below                                                                                                                                                                                       |

QA run: `npm run check` 0 errors · `npm run check:brand` all PASS · `npm run test:api` 32/32 · `node scripts/qa/e2e.mjs` 89/89 (includes axe WCAG 2.2 AA on every page at 1280px and 390px).

## Open items for Allan (`[TODO: Allan]`)

1. **Seminar form go-live:** create the GHL follow-up workflow (trigger: tag `beyond-chatgpt-request`), then set `SEMINAR_ACTIVE=true` in Netlify. No new webhook or embed code is needed: the form uses the same GHL token as the site's other forms. Every answer is saved as a contact note.
2. Hero photo (corporate setting). Until then the hero shows the journey graphic, built in HTML.
3. Whether `/products` (Digital Store) stays reachable at all. Today it is live, unlinked and `noindex`.
4. Permission to show the Payroll SME case study (built, hidden: `SHOW_PAYROLL` in `src/pages/our-work.astro`).
5. Update the GHL check-up calendar's own description.
6. Trademark check for "AI LEAP" and "Beyond ChatGPT" (IPOPHL). The footer OpenAI note is in place.

## Decisions to confirm

- **Our Work:** only the §5.5 cases are shown (guardrail 5). K-Egg, the Digital Store, the kits and the other SME projects were removed from this page; they remain on the portfolio.
- **Colours:** the new §6 palette replaces the older brand-standard greens (#004C25 / #18B957) across the site, legacy pages included.
- **5LINX figure:** written as "4.5 million pesos" (no ₱ sign), labelled founder-reported gross sales, not profit.
- **Sticky phone bar:** now "Message us" + "Book Beyond ChatGPT" (not a popup).
- **/contact** and **/resources** are not in the new sitemap, so they are treated as legacy pages (live, unlinked, `noindex`).
