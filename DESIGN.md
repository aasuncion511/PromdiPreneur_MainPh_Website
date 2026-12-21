---
name: PromdiPreneur Business & AI Solutions
description: Smarter Systems. Better Business. A consultancy proven in rooms and on real systems.
colors:
  forest: '#004C25'
  forest-deep: '#003A1C'
  forest-hover: '#14513D'
  leaf: '#18B957'
  leaf-hover: '#3FCB74'
  leaf-on-light: '#0E7A3A'
  leaf-on-forest: '#5FD68B'
  saddle: '#754000'
  sand-on-forest: '#E2C29B'
  ink: '#10241C'
  ink-body: '#26352E'
  ink-lead: '#3E4A44'
  ink-quiet: '#4A564F'
  paper: '#FFFFFF'
  stone-band: '#F7F7F3'
  hairline: '#E6E6E1'
  field-border: '#C9D0C6'
  mist-on-forest: '#D7E6DE'
  sage-on-forest: '#BFD8CC'
  sage-quiet: '#A9C7B8'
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
  stat:
    fontFamily: 'Montserrat Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '3.3rem'
    fontWeight: 700
    lineHeight: 1
    letterSpacing: '-0.03em'
  figure:
    fontFamily: 'Montserrat Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '2.2rem'
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: '-0.02em'
  title:
    fontFamily: 'Montserrat Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.5rem'
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: '-0.01em'
  lead:
    fontFamily: 'Inter Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.2rem'
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: 'Inter Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.0625rem'
    fontWeight: 400
    lineHeight: 1.625
  small:
    fontFamily: 'Inter Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.9375rem'
    fontWeight: 400
    lineHeight: 1.5
  eyebrow:
    fontFamily: 'Montserrat Variable, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.78rem'
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: '0.16em'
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
  header: '72px'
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
    textColor: '{colors.paper}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '14px 24px'
    height: '48px'
  header:
    backgroundColor: '{colors.forest-deep}'
    textColor: '{colors.paper}'
    height: '72px'
  logo-plate:
    backgroundColor: '{colors.paper}'
    rounded: '{rounded.field}'
    padding: '4px 10px'
  card:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink-lead}'
    rounded: '{rounded.card}'
    padding: '24px'
  stats-band:
    backgroundColor: '{colors.forest-deep}'
    textColor: '{colors.mist-on-forest}'
    padding: '112px 32px'
  cta-band:
    backgroundColor: '{colors.forest}'
    textColor: '{colors.paper}'
    rounded: '{rounded.band}'
    padding: '56px'
  field:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.field}'
    padding: '12px 14px'
    height: '48px'
---

# Design System: PromdiPreneur Business & AI Solutions

## Overview

**Creative North Star: "Proven in the Room"**

PromdiPreneur sells to boards, general managers and HR leaders who have seen every template consultancy site. The system answers with evidence: every section carries a real photograph of Allan at work, a named result, a cited statistic or a hard fact. Since 21 December 2026 it wears an editorial, tellix.ai-inspired finish that Allan chose: a dark forest header and footer that bookend the page, a small tracked label with a short green rule opening each section, headings whose second phrase turns green, and cards marked with a thin green edge. The effect is a professional services firm that is calm, structured and sure of its method.

Pages read as one 1120px column of alternating white and warm stone bands, broken by dark forest bands where the page makes its strongest claims: the hero, the research stats, the closing CTA. Montserrat carries the headings, tight and bold; Inter carries the reading at 17 to 18px for executives on phones. Bright leaf green is the one action colour and the one emphasised phrase. Brown appears only in small numbers and meta lines.

Photography is real and historical, never staged stock, and never implies a current client. Imagery leads the hero of every page; the rest of the proof is typographic (numbers, sources, named systems).

**Key Characteristics:**

- Proof before promise: a photo, a number with a named source, or a named system in every section.
- Dark bookends: forest-deep header, stats band and footer; forest hero and CTA band.
- Every section opens with an eyebrow (green rule plus tracked caps), then a heading whose second phrase is green.
- Thin green edges mark process and program cards; everything else is flat with hairline borders.
- One next step per page: the free Beyond ChatGPT seminar first, the 30-minute check-up second.

## Colors

A deep forest green brand on white and warm stone, lit by one bright leaf green, with sand and saddle brown for small annotations.

### Primary

- **Forest** (#004C25): Hero ground, the closing CTA panel, primary pill buttons, step-number discs, large figures on light bands. Also `--aw-color-primary`, the default colour of h1 to h3.
- **Forest Deep** (#003A1C): The header, the footer and the research stats band. Text on bright leaf buttons (7.9:1) and the dark inner focus ring.
- **Forest Hover** (#14513D): Hover fill of outline pills that sit on a forest ground.

### Secondary

- **Leaf** (#18B957): The one action colour. Bright pill buttons, the 28px rule before every eyebrow, the 3px left or 4px top edge on process and program cards, bullet dots, the outer focus outline. Never text on white.
- **Leaf Hover** (#3FCB74): Bright button hover.
- **Leaf on Light** (#0E7A3A): The green phrase in headings on white and stone (`.pp-accent`, 5.4:1), and green text links on white.
- **Leaf on Forest** (#5FD68B): The green phrase in headings, stat figures and the step number on forest grounds (`.pp-accent-dark`, 5.6:1).

### Tertiary

- **Saddle** (#754000): Small annotation on light bands: two-digit step and program numbers, the ProofCard meta line, "Typical first win" labels, the dashed foundation strip in the method diagram.
- **Sand on Forest** (#E2C29B): The eyebrow and small step numbers on forest grounds.

### Neutral

- **Ink** (#10241C): Section headings on light bands, eyebrow text on light bands, strong inline labels.
- **Ink Body** (#26352E): List items, quotes, founder story.
- **Ink Lead** (#3E4A44): Lead paragraphs and card body copy (`--aw-color-text-default`).
- **Ink Quiet** (#4A564F): Secondary lines and fine print.
- **Paper** (#FFFFFF): Default band and card surface, and the plate behind the logo on dark grounds.
- **Stone Band** (#F7F7F3): The alternating warm band and the page background.
- **Hairline** (#E6E6E1): Card borders, dividers and table rules on light bands.
- **Field Border** (#C9D0C6): Form field outline.
- **Mist on Forest** (#D7E6DE): Body and lead text on forest grounds.
- **Sage on Forest** (#BFD8CC): Secondary text and links on forest grounds (hero audience line, footer links).
- **Sage Quiet** (#A9C7B8): Source lines and fine print on forest-deep.

### Named Rules

**The One Accent Rule.** Leaf green marks the action and the one phrase that matters. One green phrase per heading, one bright button per view; a second bright button in the same view is wrong.

**The Brown Whisper Rule.** Saddle and sand are for text at 14px or smaller, numbers and dashed strips. They never fill a surface, a button or a heading.

**The Dark Bookend Rule.** Forest-deep is reserved for the header, the footer and the stats band; forest is for the hero and the CTA panel. A content band in between stays white or stone.

## Typography

**Heading Font:** Montserrat Variable (fallback ui-sans-serif), bold to extrabold and tracked tight; it carries authority without ornament.
**Body Font:** Inter Variable (fallback ui-sans-serif), plain and readable at 17 to 18px. Headings use `text-wrap: balance`; paragraphs and list items use `text-wrap: pretty` so no line ends on a lone word.

### Hierarchy

- **Display** (700, 2.4rem mobile to 3.1 to 3.25rem lg, line-height 1.06, -0.025em): Hero H1 only, white on forest, second sentence in Leaf on Forest.
- **Headline** (700, 2rem mobile to 2.6rem md, line-height 1.12, -0.02em, Ink): Every section H2, second phrase wrapped in `.pp-accent` (or `.pp-accent-dark` on forest). White at line-height 1.1 inside the CTA panel.
- **Stat** (700, 2.9rem to 3.3rem, line-height 1, -0.03em, Leaf on Forest, tabular numerals): Figures in the research stats band.
- **Figure** (700, 1.875rem to 2.2rem, -0.02em, Forest, tabular numerals): Proof-strip numbers and the "Three things" numbers.
- **Title** (800, 1.25rem to 1.5rem, -0.01em): Card and step names.
- **Lead** (400, 1.125rem mobile to 1.2rem md, line-height 1.625, Ink Lead): The paragraph under an H2, capped at about 42rem.
- **Body** (400, 16.5 to 17px, line-height 1.625): Card body, list items.
- **Small** (400, 13.5 to 15.5px): Source lines, fine print, meta.
- **Eyebrow** (Montserrat 700, 12.5px, uppercase, 0.16em tracking, Ink on light or Sand on forest): One short label per section, after a 28 by 2px leaf rule (`.pp-eyebrow`, `.pp-eyebrow-dark`).
- **Label** (Montserrat 600 to 700, 14px): Buttons, nav tabs (13.5 to 14.5px), step numbers.

### Named Rules

**The Eyebrow Rule.** Each section opens with exactly one eyebrow: a leaf rule, then two to four words in tracked caps that name the section's job ("The method", "What the research says"). Never two eyebrows in a row, never an eyebrow without a heading under it.

**The Two-Tone Heading Rule.** A section H2 is two short sentences or phrases; the second, and only the second, turns green.

## Layout

- **Column:** `max-w-[1120px] mx-auto px-5 sm:px-8`. Every section's content sits in it; hero photos and the header bleed past it (the header uses `max-w-7xl`).
- **Section rhythm:** Full-width bands at `py-20 md:py-28` (80px, 112px). Light bands alternate Paper and Stone Band; dark bands follow the Dark Bookend Rule. Homepage order: hero (forest), proof strip (white), what leaders tell me (white), research stats (forest-deep), method (white), three things (stone), programs (white), how they fit (stone), AI check (white), free ways in (stone), proof (white), founder (stone), FAQ (white), closing CTA (stone wrapper, forest panel).
- **Inside a band:** eyebrow, H2 at mt-3, lead at mt-5, main block at mt-10 to mt-14.
- **Breakpoints:** Tailwind defaults (sm 640, md 768, lg 1024, xl 1280). The header shows every nav tab from lg; the hamburger, mobile panel and bottom action bar exist only below lg. Heroes switch to split layout at lg.
- **Mobile:** Photos stack above copy at a 4:3 ratio; grids collapse to one column; horizontal arrows become downward arrows.

## Elevation & Depth

Flat. Depth comes from band alternation, dark bookends and hairline borders.

**Shadow Vocabulary:**

- **Card rest** (`0 1px 2px 0 rgb(0 0 0 / 0.05)`, Tailwind `shadow-sm`): Step cards and journey cards only.
- **Lift on hover** (`0 12px 28px -14px rgba(0,76,37,0.35)`): Linked ProofCards, with a 2px upward move.
- **Logo plate** (`0 1px 0 rgba(0,0,0,0.15)`): The white plate behind the logo in the dark header.
- **Sticky bar** (`0 -6px 20px rgba(0,0,0,.08)`): The mobile bottom action bar.

**The Hairline Rule.** Cards and panels carry a 1px hairline border; a shadow is never the only edge.

## Shapes

- **Cards, panels, photos:** 16px radius. Process and program cards add a leaf edge: 3px on the left (`.pp-card-edge`, step cards, method steps) or 4px on top (program cards).
- **Phase panels, CTA panel:** 24px radius.
- **Buttons, nav tabs, chips:** Full pill; buttons min-height 48px, tabs 44px.
- **Form fields and logo plate:** 12px radius; fields have a 1.5px Field Border outline.
- **Markers:** 8px leaf dots in lists; 28 to 36px forest discs for step numbers.

## Components

### Header

Sticky, forest-deep, 64px (72px from lg), 1px white/10 bottom rule. The official logo sits unaltered on a white 12px-radius plate. Nav tabs in white/80 Montserrat semibold, pill hover white/10, current page white on white/15 with `aria-current`. Right side: the "Free 30-min check-up" text link with a leaf underline (xl), a Messenger icon button, and one bright "Book Beyond ChatGPT" pill. Below lg, a white-outline hamburger opens a forest-deep panel with the bright pill first, the tabs, then outline pills for check-up and Messenger.

### Buttons

- **Bright** (`.btn-bright`): Leaf fill, Forest Deep bold text, hover Leaf Hover. The main action on any ground.
- **Primary** (`.btn-primary`): Forest fill, white text, hover Forest Deep. In-section actions on light bands.
- **Outline on forest** (`.btn-ghost-dark`): Transparent, 2px white/40 border, white text, hover white/10. The check-up alternative on dark grounds.
- **Text link** (`.pp-text-link`): Forest Montserrat semibold, min-height 44px, underline on hover, trailing Tabler arrow icon.
- **Focus:** 3px leaf outline at 2px offset plus a 5px Forest Deep ring, everywhere. The skip link slides in from above on focus.

### Page hero (signature)

Forest band. Home: the photo fills the left 53% at lg and fades into forest over its last 22%, with the copy on the right; the photo never runs under the headline. Inner pages (`PageHero`): full-bleed photo with a forest overlay, or a split variant with the photo on the right. Copy: eyebrow, Display H1 with a green second sentence, Mist subhead, bright pill plus outline pill, a 15px audience line.

### Proof strip

White band under the home hero. Three facts divided by hairlines (horizontal on mobile, vertical from sm): Figure over a 15px Ink Quiet label. Facts must be real and verifiable.

### Research stats band

Forest-deep band. Eyebrow, two-tone headline, then four stats in a `sm:grid-cols-2 lg:grid-cols-4` row, each under a white/20 top rule: Stat figure, a 17px Mist line, and a 13.5px Sage Quiet "Source:" line linking to the named, dated publication. Closes with a two-column bridge (bold claim left, cited explanation right) above a white/15 rule. Every figure carries its source.

### Method diagram (signature)

"Fix it first. Then AI." Phase 1 is a stone panel (24px radius, hairline) holding four white step cards with a 3px leaf left edge, saddle numbers and leaf icons; Phase 2 is a forest panel holding two translucent cards (white/7 fill, white/15 border) with sand numbers. A leaf arrow joins them (right on desktop, down on mobile). A dashed saddle strip underneath reads "people first". Each phase links to its program.

### Cards

- **Program cards** (`OfferingCards`): white, hairline, 4px leaf top edge, saddle number, Title, green tagline, body, a "Best for" line above a hairline, text link pinned to the bottom.
- **Step cards** (`StepCards`): white, hairline, rest shadow, forest number disc, Title, line, "You get" detail in a saddle label.
- **ProofCard:** white, hairline, image on top, Title, a saddle meta line naming the relationship and status ("Client, live"), body, optional external link; linked cards lift on hover.

### Journey diagram

A horizontal chain (vertical on mobile) of a start card, numbered white step cards and a result card, revealed in sequence on scroll unless reduced motion is set, with a summary bar underneath.

### Closing CTA band

Stone wrapper, forest 24px panel, `md:grid-cols-[1fr_auto]`: white headline and Mist line left; stacked bright pill (seminar) and outline pill (check-up) right.

### Footer

Forest-deep. Logo on a white plate, tagline in Leaf on Forest, Explore and Contact columns of 44px Sage links, legal row above a white/10 rule, trademark note in 12px Sage text.

### Forms

`.pp-field`: white, 1.5px Field Border, 12px radius, min-height 48px; focus turns the border forest with a leaf/30 ring. Required marks and errors in #A3261B with `aria-invalid`. Radio and checkbox targets live inside 44px pill labels.

### Mobile sticky bar

Below lg, a fixed white/95 bottom bar with a top hairline: Messenger outline pill plus bright seminar pill.

## Do's and Don'ts

### Do:

- **Do** wrap every section in the 1120px column and keep bands at `py-20 md:py-28`.
- **Do** open each section with one `.pp-eyebrow` and a two-tone H2 (`.pp-accent` on light, `.pp-accent-dark` on forest).
- **Do** carry a real photograph, a named result, a cited statistic or a hard fact in every section, and link every statistic to its named, dated source.
- **Do** use real photos only. Historical photos must not imply current clients: no client named in alt text or captions, no visible company names, no photos of other presenters.
- **Do** keep the official logo unaltered and on a white plate whenever the ground is dark.
- **Do** use Tabler SVG icons for arrows and affordances, `aria-hidden` when decorative.
- **Do** label every proof item's relationship with the ProofCard meta line, and label illustrative content as illustrative.
- **Do** end each page with the closing CTA band: Beyond ChatGPT first, check-up second.

### Don't:

- **Don't** show prices, peso amounts, quotation or invoice wording anywhere; the build fails on any peso amount.
- **Don't** guarantee ISO certification, sales, leads or results; readiness is not certification.
- **Don't** fabricate testimonials, client logos, results or statistics.
- **Don't** set Leaf (#18B957) as text on white; use Leaf on Light (#0E7A3A).
- **Don't** use more than one eyebrow per section or more than one green phrase per heading.
- **Don't** put a leaf edge on anything but process, step and program cards.
- **Don't** use gradient text; the only gradients are the photo-to-forest fades in heroes.
- **Don't** use text-glyph arrows (→, ↗, ») as link or button affordances; use SVG icons.
- **Don't** nest a card inside a card; flatten the inner one to a divider or drop its surface (`RequestByEmail flat`).
- **Don't** use ® on "Fix it first. Then AI.™" until the IPOPHL registration is granted; ™ is used now.
