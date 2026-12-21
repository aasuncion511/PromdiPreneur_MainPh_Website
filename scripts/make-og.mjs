// Builds the 1200×630 Open Graph images (handoff v2.4 §7) from HTML. The official logo is placed unaltered on a light
// rounded plate (§6: no official white version supplied yet).
// Run: node scripts/make-og.mjs   → src/assets/images/og/<page>.png
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = new URL('..', import.meta.url).pathname;
const logo = `data:image/webp;base64,${readFileSync(`${root}src/assets/images/brand/promdipreneur-logo-480.webp`).toString('base64')}`;
const font = (f) =>
  `data:font/woff2;base64,${readFileSync(`${root}node_modules/@fontsource-variable/${f}`).toString('base64')}`;
const PAGES = {
  home: [
    'Business Transformation & AI Solutions',
    'Fix how your organization works. Then put AI to work.',
    'Process Improvement · AI LEAP Program · AI LEAP Academy',
  ],
  'business-process-improvement': [
    'Offering 1 · ISO 9001 aligned',
    'Business Process Improvement',
    'Diagnose · Standardize · Blueprint',
  ],
  'ai-leap': ['Offering 2 · Adoption and implementation', 'AI LEAP Program', 'Learn · Equip · Automate · Partner'],
  'ai-leap-academy': [
    'Offering 3 · ChatGPT and Claude training',
    'AI LEAP Academy',
    'Recorded, self-paced courses for your employees',
  ],
  'beyond-chatgpt': ['Complimentary executive seminar', 'Beyond ChatGPT', 'For boards and leadership teams'],
  'ai-check': ['2-minute AI check', 'Is your business ready for AI?', '8 questions · instant score out of 16'],
  'our-work': ['Our Work', 'Systems we build and run', 'In our own businesses and for clients'],
  about: ['About', 'People first. Then systems. Then AI.', '20+ years of operations · Cagayan de Oro'],
  diagnostic: ['Free 30-minute check-up', 'Talk to us first', 'One recommended first step. No obligation.'],
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [slug, [eyebrow, title, sub]] of Object.entries(PAGES)) {
  await page.setContent(`<!doctype html><html><head><style>
    @font-face{font-family:M;src:url(${font('montserrat/files/montserrat-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
    body{margin:0;width:1200px;height:630px;background:#004C25;font-family:M;color:#BFD8CC;position:relative;overflow:hidden}
    .wrap{position:absolute;inset:64px 72px}
    img{height:84px;background:#fff;padding:14px 20px;border-radius:18px}
    .eb{margin-top:56px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;font-size:22px;color:#E2C29B}
    h1{margin:14px 0 0;font-weight:800;font-size:${title.length > 40 ? 56 : title.length > 26 ? 66 : 92}px;line-height:1.05;color:#fff}
    h1 b{color:#18B957}
    .sub{margin-top:22px;font-size:30px;font-weight:600}
    .bar{position:absolute;left:0;right:0;bottom:0;height:14px;background:#18B957}
    .tag{position:absolute;right:72px;bottom:44px;font-size:20px;font-weight:700;color:#18B957}
  </style></head><body><div class="wrap"><img src="${logo}" alt="">
  <div class="eb">${eyebrow}</div><h1>${title.replace('→', '<b>→</b>')}</h1><div class="sub">${sub}</div></div>
  <div class="tag">Smarter Systems. Better Business.</div><div class="bar"></div></body></html>`);
  await page.waitForTimeout(150);
  await page.screenshot({ path: `${root}src/assets/images/og/${slug}.png` });
  console.log('og:', slug);
}
await browser.close();
