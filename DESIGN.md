---
name: PromdiPreneur Business & AI Solutions
description: Smarter Systems. Better Business. A consultancy proven in rooms and on real systems.
colors:
  forest: '#0B3D2E'
  forest-deep: '#072A20'
  forest-hover: '#14513D'
  leaf: '#6CC24A'
  leaf-hover: '#82D062'
  leaf-on-light: '#3D8A2A'
  saddle: '#8B5E34'
  ink: '#10241C'
  ink-body: '#26352E'
  ink-lead: '#3E4A44'
  ink-quiet: '#4A564F'
  paper: '#FFFFFF'
  stone-band: '#F4F4F0'
  stone-panel: '#FAFAF7'
  hairline: '#E6E6E1'
  hairline-ledger: '#E1E1DB'
  hairline-row: '#ECECE7'
  mist-on-forest: '#D7E6DE'
  sage-on-forest: '#A9C7B8'
  mist-on-band: '#C9DED2'
typography:
  display:
    fontFamily: 'Montserrat Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '3.25rem'
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: '-0.025em'
  headline:
    fontFamily: 'Montserrat Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '2.6rem'
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: '-0.02em'
  figure:
    fontFamily: 'Montserrat Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '2.2rem'
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: '-0.02em'
  title:
    fontFamily: 'Montserrat Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.5rem'
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '-0.01em'
  lead:
    fontFamily: 'Inter Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.2rem'
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: 'Inter Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.03rem'
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: 'Inter Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.97rem'
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: 'Montserrat Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 600
    lineHeight: 1.4
rounded:
  field: '12px'
  card: '16px'
  band: '24px'
  pill: '9999px'
spacing:
  gutter-sm: '20px'
  gutter: '32px'
  column: '1120px'
  section-sm: '80px'
  section: '112px'
  stack: '48px'
components:
  button-bright:
    backgroundColor: '{colors.leaf}'
    textColor: '{colors.forest-deep}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '14px 28px'
    height: '48px'
  button-bright-hover:
    backgroundColor: '{colors.leaf-hover}'
  button-primary:
    backgroundColor: '{colors.forest}'
    textColor: '{colors.paper}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '14px 28px'
    height: '48px'
  button-primary-hover:
    backgroundColor: '{colors.forest-deep}'
  button-ghost-dark:
    backgroundColor: '{colors.forest}'
    textColor: '{colors.paper}'
    rounded: '{rounded.pill}'
    padding: '14px 24px'
    height: '48px'
  button-ghost-dark-hover:
    backgroundColor: '{colors.forest-hover}'
  proof-card:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink-lead}'
    rounded: '{rounded.card}'
    padding: '24px'
  step-ledger:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink-body}'
    rounded: '{rounded.card}'
    padding: '32px 40px'
  cta-band:
    backgroundColor: '{colors.forest}'
    textColor: '{colors.paper}'
    rounded: '{rounded.band}'
    padding: '56px'
---

# Design System: PromdiPreneur Business & AI Solutions

## Overview

**Creative North Star: "Proven in the Room"**

PromdiPreneur sells to boards and general managers who have seen every template consultancy site. The system answers with evidence: every section carries a photograph of real work, a named result, or a hard fact. It refuses the icon-card SaaS default. Pages read as calm alternating white and warm stone bands in one 1120px column, with near-black ink, dark forest green for the hero, the CTA band and the footer, and bright leaf green as the single accent.

The tone is a professional services firm with operational dirt under its nails: tight Montserrat headings, plain Inter body at reading size, hairline borders and 16px corners instead of shadows, pill buttons. Brown appears only in small source lines, step numbers and list markers, never as a fill. Photography is real and full-bleed where it leads; nothing is decorative.

The homepage (src/pages/index.astro) is the reference build. Roll out to /manual-to-ai, /ai-leap, /beyond-chatgpt, /diagnostic, /our-work and /about by reusing its column, band rhythm, h2 and lead strings, and the components below.

**Key Characteristics:**

- Proof before promise: a photo, a number or a named system in every section.
- One 1120px column; white and #F4F4F0 bands alternate at py-20 md:py-28.
- Flat surfaces: hairline borders and 16px radius; shadow only on hover lift.
- One accent (leaf green) on buttons and the key phrase; brown only for small labels.
- One next step per page: the Beyond ChatGPT seminar, the Check-up as the alternative.

## Colors

A deep forest green brand on white and warm stone, with one bright leaf accent and a quiet saddle brown for annotations.

### Primary

- **Forest** (#0B3D2E): Hero ground, dark CTA band, footer, primary (dark) pill buttons, proof-strip figures, inline emphasis lines and text links. Also the `--aw-color-primary` variable that h1/h2/h3 inherit by default.
- **Forest Deep** (#072A20): Text on leaf-green buttons (7.9:1), primary button hover, and the dark inner focus ring.
- **Forest Hover** (#14513D): Hover fill of the outline pill that sits on a forest ground.

### Secondary

- **Leaf** (#6CC24A): The one accent. Bright pill buttons, the second sentence of the hero H1, link underline decoration, the 2px top rule on seminar feature items, founder proof bullets, the outer focus ring. Never body text on white.
- **Leaf on Light** (#3D8A2A): The accent darkened for legible text on white (the founder name in "Led by Allan Asuncion").

### Tertiary

- **Saddle** (#8B5E34): Small annotation only: ProofCard meta line, two-digit step numbers, pain-list dots.

### Neutral

- **Ink** (#10241C): Section headings and strong inline labels.
- **Ink Body** (#26352E): List items, step lines, founder quote.
- **Ink Lead** (#3E4A44): Lead paragraphs and card body copy (also `--aw-color-text-default`).
- **Ink Quiet** (#4A564F): Secondary lines: proof-strip labels, "You get" lines, founder role, fine print.
- **Paper** (#FFFFFF): Default band and card surface.
- **Stone Band** (#F4F4F0): The alternating gray band.
- **Stone Panel** (#FAFAF7): Inset panel on a white band (the "Signs" checklist).
- **Hairline** (#E6E6E1): Default border and divider on white: proof-strip rules, panel borders, section dividers.
- **Hairline Ledger / Row** (#E1E1DB / #ECECE7): Outer border and row rules of the step ledger on a stone band.
- **Mist, Sage, Band Mist** (#D7E6DE, #A9C7B8, #C9DED2): Text on forest: hero subhead, hero audience line, CTA band body.

### Named Rules

**The One Accent Rule.** Leaf green marks the action and the one phrase that matters. If more than one heading phrase per viewport is green, one is wrong.

**The Brown Whisper Rule.** Saddle brown is for text at 14px or smaller and 6px dots. It never fills a surface, a button or a heading.

## Typography

**Heading Font:** Montserrat Variable (fallback ui-sans-serif), bold and tracked tight; it carries authority without ornament.
**Body Font:** Inter Variable (fallback ui-sans-serif), plain and readable at 18px for executives on phones.

### Hierarchy

- **Display** (700, 2.5rem mobile, 3rem sm, 3.25rem lg, line-height 1.06, -0.025em): Hero H1 only, white on forest, second sentence in leaf.
- **Headline** (700, 2rem mobile to 2.6rem md, line-height 1.12, -0.02em, Ink): Every section H2. Use the exact string `text-[2rem] md:text-[2.6rem] leading-[1.12] font-bold tracking-[-0.02em] text-[#10241C]` (the `h2` constant in index.astro; FounderBlock and CtaBand repeat it). On forest, the same scale in white at line-height 1.1.
- **Figure** (700, 1.875rem to 2.2rem, -0.02em, Forest, tabular numerals): Proof-strip numbers.
- **Title** (700, 1.25rem to 1.5rem, -0.01em): Step names, ProofCard titles (1.25rem extrabold), panel headings (1.125rem).
- **Lead** (400, 1.125rem mobile to 1.2rem md, line-height 1.625, Ink Lead): The paragraph under each H2. Exact string `text-lg md:text-[1.2rem] leading-relaxed text-[#3E4A44]` (the `lead` constant). Cap at max-w-2xl when it spans the full column.
- **Body** (400, 16.5px to 18px): List items, step lines.
- **Small** (400, 15 to 15.5px, Ink Quiet): Secondary lines, card body, fine print.
- **Label** (Montserrat 600 to 700, 14px): Buttons, ProofCard meta line, step numbers. Sentence case only.

### Named Rules

**The Sentence Case Rule.** No uppercase tracked labels above headings. A heading starts the section by itself.

## Layout

- **Column:** `max-w-[1120px] mx-auto px-5 sm:px-8` (the `wrap` constant). Every section's content sits in it; only the hero photo bleeds past it.
- **Section rhythm:** Each section is a full-width band at `py-20 md:py-28` (80px, 112px), alternating Paper and Stone Band. Homepage order: hero (forest), proof strip (white, bottom hairline), problem (white), program (stone), seminar (white), proof (stone), founder (white), CTA band (white wrapper at py-16 md:py-24).
- **Inside a band:** H2, then lead at mt-5, then the main block at mt-12. Two-column bands use `lg:grid-cols-2` or `lg:grid-cols-[1fr_1.1fr]` with `gap-12 lg:gap-16`.
- **Breakpoints:** Tailwind defaults (sm 640, md 768, lg 1024, xl 1280). The hero switches to the split layout at lg; the sticky bottom bar shows below xl.
- **Mobile:** Photos stack above copy; grids collapse to one column; the proof strip uses horizontal dividers instead of vertical ones.

## Elevation & Depth

Flat. Depth comes from band alternation and hairline borders, not shadow.

**Shadow Vocabulary:**

- **Lift on hover** (`0 12px 28px -14px rgba(11,61,46,0.35)`): Linked ProofCards only, with a 2px upward move.
- **Sticky bar** (`0 -6px 20px rgba(0,0,0,.08)`): The mobile bottom action bar.
- **Scrolled header** (`0 0.375rem 1.5rem 0 rgb(140 152 164 / 13%)`): Header after scroll.

**The Hairline Rule.** Cards and panels at rest carry a 1px hairline border and no shadow.

## Shapes

- **Cards, panels, photos:** 16px radius (rounded-2xl). Photos in content sections are rounded and `object-cover`.
- **CTA band:** 24px radius (rounded-3xl).
- **Buttons:** Full pill, min-height 48px.
- **Form fields:** 12px radius, 1.5px border #C9D0C6.
- **Markers:** 6 to 8px round dots (saddle on pain lists, leaf on founder proof). Feature items use a 2px leaf top rule.

## Components

### Buttons

Pills in Montserrat semibold, min-height 48px, padding 14px 28px.

- **Bright** (`.btn-bright`): Leaf fill, Forest Deep text, bold; hover #82D062. The primary seminar CTA on any ground.
- **Primary** (`.btn-primary`): Forest fill, white text; hover Forest Deep. In-section CTAs on white and stone.
- **Outline on forest** (`.btn-ghost-dark` or the CtaBand outline): transparent or forest fill, 2px white/40 border, white text; hover white/10 or #14513D. The Check-up alternative.
- **Text link** (`.pp-text-link`): Forest Montserrat semibold, min-height 44px, underline on hover, trailing Tabler SVG arrow (`tabler:arrow-right`, `tabler:arrow-up-right` for external).
- **Focus:** 3px leaf outline at 2px offset plus a 5px Forest Deep ring, everywhere.

### Hero (signature)

Forest section. At lg the photo fills the left 60% (`lg:absolute lg:inset-y-0 lg:left-0 lg:w-[60%]`) and fades into solid forest through a left-ward gradient to 24%, plus a bottom fade; copy sits in the right 40% (max 500px), min-height 640px, py-32. Below lg the photo stacks on top at 280px (sm 380px) with a bottom fade. Copy: Display H1 with the second sentence in leaf, one-line subhead in Mist, Bright pill plus outline pill, audience line in Sage at 15px.

### Proof strip

White band directly under the hero, bottom hairline. Three-column list in the column, divided by hairlines (horizontal on mobile, vertical from sm). Each item: a Figure (Forest, tabular) over a 15px Ink Quiet label. Facts must be real and sourced.

### Step ledger

An ordered list in one white card on a stone band: 16px radius, #E1E1DB border, rows separated by #ECECE7. Each row: `md:grid-cols-[220px_1fr]`, padding 28 to 32px vertical, 24 to 40px horizontal. Left: two-digit saddle number (01) beside a Title. Right: the step line at 18px Ink Body, then "You get:" in Forest semibold with the deliverable in Ink Quiet.

### ProofCard

White card, 16px radius, 1px border, image on top (16:10, object-top) then padding 20 to 24px: Title (1.25rem extrabold), a **meta line** in saddle 14px semibold stating the relationship and status ("Client, live", "Our own company, live", "Official digital check-in partner, 2026"), body at 15.5px Ink Lead, optional external link pinned to the bottom with an `arrow-up-right` SVG. Linked cards lift on hover and the whole card is the hit area. A `row` layout puts the image beside the text from md. Three across at `md:grid-cols-3 gap-5`.

### Dark CTA band

Closes every page. White section wrapper (py-16 md:py-24), inner forest panel with 24px radius, padding 40 to 56px, `md:grid-cols-[1fr_auto]`. Left: white Headline and one Band Mist line. Right: stacked Bright pill (seminar) and outline pill (Check-up), min-width 300px.

### Founder block

`md:grid-cols-[340px_1fr]`. Left: studio portrait, 4:5, 16px radius. Right: Headline "Led by" with the name in Leaf on Light, role line in Ink Quiet, quote at lead size in Ink Body, leaf-dot proof list, then LinkedIn and "More about Allan" text links with SVG icons.

### Checklist panel

Stone Panel inset on white, 16px radius, hairline border; heading row, then rows split by hairlines with saddle dots, closing line separated by a hairline.

### Mobile sticky bar

Below xl, fixed bottom bar (white/95, top hairline): Messenger outline pill plus Bright seminar pill; hidden while the hero CTAs are on screen and on thank-you pages.

## Do's and Don'ts

### Do:

- **Do** wrap every section in the 1120px column (`max-w-[1120px] mx-auto px-5 sm:px-8`) and alternate white and #F4F4F0 bands at `py-20 md:py-28`.
- **Do** reuse the exact h2 and lead class strings from index.astro on every page.
- **Do** carry a real photograph, a named result or a hard fact in every section.
- **Do** use real photos only. Historical photos (coaching, facilitation, presenting) must not imply current clients: no client named in alt text or captions, no visible company names.
- **Do** remove third-party logos (shirts, banners, slides) from photos before they ship.
- **Do** use Tabler SVG icons for arrows and affordances, `aria-hidden` when decorative.
- **Do** label the relationship on every proof item with the ProofCard meta line, and label illustrative content as illustrative.
- **Do** end each page with the dark CTA band: Beyond ChatGPT first, Check-up second.

### Don't:

- **Don't** use eyebrows, kickers or uppercase tracked pills above headings (`.pp-eyebrow`, `.pp-tagline`, `.pp-badge` are legacy; do not use them on new pages).
- **Don't** use text-glyph arrows (→, ↗, ») as link or button affordances; use SVG icons.
- **Don't** use gradient text. The only gradients are the photo-to-forest fades in the hero.
- **Don't** use side-stripe borders (a thick colored left or right edge on cards, quotes or callouts).
- **Don't** show prices anywhere.
- **Don't** guarantee ISO certification, sales, leads or results; readiness is not certification.
- **Don't** fabricate testimonials, client logos or numbers.
- **Don't** set leaf green (#6CC24A) as text on white; use #3D8A2A.
- **Don't** add icon-card grids, stock photography or shadows on resting cards.
