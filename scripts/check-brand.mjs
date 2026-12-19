// Release guard: fails if retired branding, ₱ prices, AstroWind demo content or a fake ebook download appear in
// customer-facing output; checks preview builds are not indexable. Run after a build: npm run check:brand
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const RULES = [
  [
    'retired brand terms',
    [
      /\bBASA\b/i,
      /Business Automation Solutions? Architect/i,
      /Business Automation Systems Architect/i,
      /Automation Implementer/i,
      /PromdiPreneur Digital Solutions/i,
    ],
  ],
  ['prices outside the Pricing section', [/₱\s?\d/, /\bPHP\s?\d/]],
  // Rebuild v1 §9/§10 guardrails: old seminar name, promised results, "since 2017" for the consultancy.
  ['rebuild guardrail terms', [/Executive AI Briefing/i, /\bguarantee(?!d\.)/i, /\bcertified\b/i, /since 2017/i]],
  [
    'AstroWind demo content',
    [/AstroWind/, /onwidget/i, /8D46E7/i, /Lorem ipsum/i, /pixabay/i, /Tailwind CSS template/i],
  ],
];
// Prices are allowed ONLY in the homepage Pricing section (Allan, 2026-11-01, homepage v2 decision 1):
// the source of truth is src/data/pricing.ts, and in the build only <section id="pricing"> may show ₱ amounts.
const PRICE_SOURCE = join('src', 'data', 'pricing.ts');
const stripPricing = (f, text) =>
  f.endsWith('.html')
    ? text
        .replace(/<section\b[^>]*\bid="?pricing"?[^>]*>[\s\S]*?<\/section>/, '')
        // Website v2: approved SalesAssist prices may show in #plans and in elements marked data-price-ok.
        .replace(/<section\b[^>]*\bid="?plans"?[^>]*>[\s\S]*?<\/section>/, '')
        .replace(/<([a-z]+)\b[^>]*\bdata-price-ok\b[^>]*>[\s\S]*?<\/\1>/g, '')
    : text;
const TEXT = new Set(['.html', '.js', '.css', '.txt', '.xml', '.astro', '.ts', '.md', '.mjs']);
const walk = (d) =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : TEXT.has(extname(p)) ? [p] : [];
  });

const LEGACY_RE = /^dist\/(salesassist|products|resources|contact)\//;
let failed = false;
for (const dir of ['dist', 'src']) {
  const files = walk(join(root, dir));
  for (const [label, res] of RULES) {
    const hits = [];
    // Rebuild guardrails apply to the linked, built site; legacy pages (unlinked, noindex) are out of scope.
    if (label === 'rebuild guardrail terms' && dir !== 'dist') continue;
    for (const f of files) {
      if (label === 'rebuild guardrail terms' && LEGACY_RE.test(relative(root, f))) continue;
      if (label === 'prices outside the Pricing section' && relative(root, f) === PRICE_SOURCE) continue;
      const text = readFileSync(f, 'utf8');
      (label === 'prices outside the Pricing section' ? stripPricing(f, text) : text)
        .split('\n')
        .forEach(
          (line, i) =>
            res.some((r) => r.test(line)) && hits.push(`${relative(root, f)}:${i + 1}: ${line.trim().slice(0, 110)}`)
        );
    }
    console.log(`${hits.length ? 'FAIL' : 'PASS'}  ${dir}/: ${label} (${hits.length})`);
    hits.slice(0, 15).forEach((h) => console.log('      ' + h));
    if (hits.length) failed = true;
  }
}

const pages = walk(join(root, 'dist')).filter((f) => f.endsWith('.html'));

// Website v2 (Allan, 2026-12-05): outside the legacy #pricing section, the built site may only show the four
// approved SalesAssist amounts (src/data/pricing.ts → APPROVED_PRICES). Any other ₱ amount fails.
const APPROVED = new Set(['₱1,950', '₱3,500', '₱3,000', '₱6,500']);
const badPrices = [];
for (const f of pages) {
  const html = readFileSync(f, 'utf8')
    .replace(/<section\b[^>]*\bid="?pricing"?[^>]*>[\s\S]*?<\/section>/, '')
    .replace(/<script[\s\S]*?<\/script>/g, '');
  for (const m of html.matchAll(/₱\s?[\d,]+/g))
    if (!APPROVED.has(m[0].replace(/\s/, '').replace(/,$/, ''))) badPrices.push(`${relative(root, f)} -> ${m[0]}`);
}
console.log(`${badPrices.length ? 'FAIL' : 'PASS'}  dist/: only approved SalesAssist prices (${badPrices.length})`);
badPrices.slice(0, 15).forEach((h) => console.log('      ' + h));
if (badPrices.length) failed = true;

// Fake-download guard: every PDF link in the built site must point at a file that actually ships.
const deadPdf = [];
for (const f of pages)
  for (const m of readFileSync(f, 'utf8').matchAll(/href="(\/[^"]+\.pdf)"/gi))
    if (!existsSync(join(root, 'dist', m[1]))) deadPdf.push(`${relative(root, f)} -> ${m[1]}`);
console.log(
  `${deadPdf.length ? 'FAIL' : 'PASS'}  dist/: every PDF link points at a shipped file (${deadPdf.length} dead)`
);
deadPdf.forEach((d) => console.log('      ' + d));
failed ||= deadPdf.length > 0;
const robots = readFileSync(join(root, 'dist/robots.txt'), 'utf8');
const headers = readFileSync(join(root, 'dist/_headers'), 'utf8');
const preview = readFileSync(join(root, 'dist/index.html'), 'utf8').includes('Preview for approval');
// The HTML minifier may reorder attributes, so match the robots meta in either order.
const noindex = (f) => /<meta (?=[^>]*name="robots")(?=[^>]*content="noindex)[^>]*>/.test(readFileSync(f, 'utf8'));
if (preview) {
  const ok =
    pages.every(noindex) && robots.includes('Disallow: /\n') && headers.includes('X-Robots-Tag: noindex, nofollow');
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  preview: noindex on all ${pages.length} pages + robots Disallow + X-Robots-Tag`
  );
  failed ||= !ok;
} else {
  // Rebuild v1: legacy pages and /diagnostic are noindex too.
  const shouldNoindex = (f) => /thank-you|404|salesassist|products|resources|contact|diagnostic/.test(f);
  const bad = pages.filter((f) => noindex(f) !== shouldNoindex(f)).map((f) => relative(root, f));
  console.log(
    `${bad.length ? 'FAIL' : 'PASS'}  production: content pages indexable, thank-you/404 noindex ${bad.join(' ')}`
  );
  failed ||= bad.length > 0;
}
process.exit(failed ? 1 : 0);
