// Builds the 1200×630 Open Graph images (Rebuild v1 §7) from HTML with the official white logo, unaltered.
// Run: node scripts/make-og.mjs   → src/assets/images/og/<page>.png
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = new URL('..', import.meta.url).pathname;
const logo = `data:image/webp;base64,${readFileSync(`${root}src/assets/images/brand/promdipreneur-logo-white-1200.webp`).toString('base64')}`;
const font = (f) =>
  `data:font/woff2;base64,${readFileSync(`${root}node_modules/@fontsource-variable/${f}`).toString('base64')}`;
const PAGES = {
  home: ['Business & AI Solutions', 'Manual → AI', 'Fix it first. Then AI.'],
  'beyond-chatgpt': ['Complimentary executive seminar', 'Beyond ChatGPT', 'For cooperatives and corporations'],
  'manual-to-ai': ['Flagship program', 'Manual → AI', 'Review · Fix · Plan · Automate · Built on ISO 9001'],
  'ai-leap': ['AI-only program', 'AI LEAP', 'Learn · Equip · Automate · Partner'],
  'our-work': ['Our Work', 'Systems we build and run', 'In our own businesses and for clients'],
  about: ['About', 'People first. Then systems. Then AI.', '20+ years of operations · Cagayan de Oro'],
  diagnostic: ['Free 30-minute check-up', 'Talk to us first', 'One recommended first step. No obligation.'],
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [slug, [eyebrow, title, sub]] of Object.entries(PAGES)) {
  await page.setContent(`<!doctype html><html><head><style>
    @font-face{font-family:M;src:url(${font('montserrat/files/montserrat-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
    body{margin:0;width:1200px;height:630px;background:#0B3D2E;font-family:M;color:#BFD8CC;position:relative;overflow:hidden}
    .wrap{position:absolute;inset:64px 72px}
    img{height:96px}
    .eb{margin-top:56px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;font-size:22px;color:#E2C29B}
    h1{margin:14px 0 0;font-weight:800;font-size:${title.length > 26 ? 64 : 92}px;line-height:1.05;color:#fff}
    h1 b{color:#6CC24A}
    .sub{margin-top:22px;font-size:30px;font-weight:600}
    .bar{position:absolute;left:0;right:0;bottom:0;height:14px;background:#6CC24A}
    .tag{position:absolute;right:72px;bottom:44px;font-size:20px;font-weight:700;color:#6CC24A}
  </style></head><body><div class="wrap"><img src="${logo}" alt="">
  <div class="eb">${eyebrow}</div><h1>${title.replace('→', '<b>→</b>')}</h1><div class="sub">${sub}</div></div>
  <div class="tag">Smarter Systems. Better Business.</div><div class="bar"></div></body></html>`);
  await page.waitForTimeout(150);
  await page.screenshot({ path: `${root}src/assets/images/og/${slug}.png` });
  console.log('og:', slug);
}
await browser.close();
