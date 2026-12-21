// Writes dist/robots.txt and dist/_headers (Netlify). Preview builds (PUBLIC_PREVIEW=1) are blocked from indexing
// three ways: noindex meta (PageLayout), robots.txt Disallow, and an X-Robots-Tag header.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

// Ebook guard (Final Ebook Addendum): the ebook may only be switched on when the PDF really ships with the site.
const brand = readFileSync(new URL('../src/data/brand.ts', import.meta.url), 'utf8');
const ebookLive = /ebookLive:\s*true/.test(brand);
const pdfPath = brand.match(/pdfPath:\s*'([^']+)'/)?.[1];
if (ebookLive && !(pdfPath && existsSync(new URL(`../dist${pdfPath}`, import.meta.url)))) {
  console.error(
    `postbuild: FEATURES.ebookLive is true but ${pdfPath} is not in the build. Add the PDF to public${pdfPath}.`
  );
  process.exit(1);
}
// Until the ebook is approved and live, the PDF is NOT published (it stays in the repo only), so it can't be
// downloaded early by guessing the URL (Final Ebook Addendum §6 publishing gate).
if (!ebookLive && pdfPath && existsSync(new URL(`../dist${pdfPath}`, import.meta.url))) {
  rmSync(new URL(`../dist${pdfPath}`, import.meta.url));
  console.log(`postbuild: ebook inactive, so ${pdfPath} was left out of this build`);
}

const site = 'https://promdipreneur.com';
// Allan, 2026-12-19: the main site shows only the hero offer. SalesAssist, the Digital Store, resources and the old
// contact page were removed and redirect below. /diagnostic stays live but noindex (Rebuild v1 §7).
const LEGACY = ['/diagnostic'];
const preview = process.env.PUBLIC_PREVIEW === '1';
const dist = new URL('../dist/', import.meta.url);

writeFileSync(
  new URL('robots.txt', dist),
  preview
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\nDisallow: /thank-you\n\nSitemap: ${site}/sitemap-index.xml\n`
);

// AstroWind ships small inline scripts (scroll/menus), so script-src keeps 'unsafe-inline'; everything else is locked down.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://cloud.umami.is",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.umami.is https://api-gateway.umami.dev",
  "img-src 'self' data: https://*.google-analytics.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  'frame-src https://calendar.google.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join('; ');
writeFileSync(
  new URL('_headers', dist),
  `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=31536000
  X-Frame-Options: DENY
${preview ? '  X-Robots-Tag: noindex, nofollow\n' : ''}
/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/thank-you
  X-Robots-Tag: noindex
${LEGACY.map((p) => `${p}\n  X-Robots-Tag: noindex`).join('\n')}

/resources/*.pdf
  X-Robots-Tag: noindex
`
);
// /go/ layer: one 302 per destination with a goId (src/data/brand.ts is the single source of truth).
const { DESTINATIONS } = await import(new URL('../src/data/brand.ts', import.meta.url).href);
const goRedirects = Object.values(DESTINATIONS)
  .filter((d) => d.goId && d.url && /^https:\/\//.test(d.url))
  .map((d) => `/go/${d.goId}  ${d.url}  302`);
if (goRedirects.length < 8) throw new Error(`postbuild: expected the /go/ destinations, got ${goRedirects.length}`);
// Relative redirects (Netlify). Astro's own static redirects resolve to the absolute production domain, which would
// send preview visitors to the live site, so redirects live here instead. Paths from earlier review previews only.
writeFileSync(
  new URL('_redirects', dist),
  [
    // Website v2 (Allan, 2026-12-05): Our Work lives at /our-work.
    '/work  /our-work  301',
    // Website v2: the All Services menu lives on Home.
    '/services  /#services  301',
    // Allan, 2026-12-19: old SME pages leave the main site. The Digital Store lives on its own site already.
    // SalesAssist goes to Home for now (302: it moves to its own subdomain later, then only this line changes).
    '/products  https://shop.promdipreneur.com/products-list  302',
    '/products/*  https://shop.promdipreneur.com/products-list  302',
    '/salesassist  /  302',
    '/salesassist/*  /  302',
    '/growth-services  /  302',
    '/resources  /  301',
    '/resources/*  /  301',
    '/free-guide  /  301',
    '/free-guide/*  /  301',
    '/contact  /diagnostic  301',
    // Addendum 1: "Discovery" is now the online questionnaire; the 30-min session with Allan is the Diagnostic.
    '/discovery  /diagnostic  301',
    // Handoff v2.4 §4: Manual → AI is messaging only now. Every old flagship URL goes straight to the new page
    // (no redirect chain). Short links for the seminar and the Academy in emails and posts.
    '/manual-to-ai  /business-process-improvement  301',
    '/manual-to-ai/  /business-process-improvement  301',
    '/business-improvement  /business-process-improvement  301',
    '/academy  /ai-leap-academy  301',
    '/go/dst_beyond_chatgpt  /beyond-chatgpt  302',
    '/go/dst_academy  /ai-leap-academy  302',
    // Addendum 1 §3: outbound /go/<destination_id> links (302 so a destination can change without cache problems).
    ...goRedirects,
    '',
  ].join('\n')
);
console.log(`postbuild: robots.txt + _headers written (${preview ? 'PREVIEW: noindex' : 'production'})`);
