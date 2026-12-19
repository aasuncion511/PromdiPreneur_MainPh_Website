// End-to-end QA in real Chromium against the production build + scripts/local-server.mjs (real pipelines).
//   PUBLIC_GA4_ID=G-TEST123456 npm run build     # placeholder ID: exercises analytics, Google is never contacted
//   PORT=4321 node scripts/local-server.mjs &
//   node scripts/qa/e2e.mjs                       # PASS/FAIL lines; artifacts in scripts/out/
import { createRequire } from 'node:module';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = new URL('../..', import.meta.url).pathname;
const BASE = process.env.BASE || 'http://localhost:4321';
const out = join(root, 'scripts/out');
const data = join(root, '.local-data');
mkdirSync(out, { recursive: true });

const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok: !!ok, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  — ${String(detail).slice(0, 220)}` : ''}`);
};
const mode = (q) => fetch(`${BASE}/__qa/mode?${q}`).then((r) => r.json());
const clear = () =>
  ['inquiries', 'outbox', 'leads', 'sheet'].forEach(
    (d) => (rmSync(join(data, d), { recursive: true, force: true }), mkdirSync(join(data, d), { recursive: true }))
  );
const read = (d) => readdirSync(join(data, d)).map((f) => JSON.parse(readFileSync(join(data, d, f), 'utf8')));
const PAGES = [
  '/',
  '/beyond-chatgpt',
  '/manual-to-ai',
  '/ai-leap',
  '/salesassist',
  '/our-work',
  '/products',
  '/about',
  '/resources',
  '/resources/free-ebook',
  '/diagnostic',
  '/contact',
  '/privacy',
  '/terms',
  '/thank-you',
  '/resources/free-ebook/thank-you',
];
const PII = {
  name: 'Maria QA Santos',
  email: 'maria.qa@example.com',
  business: 'QA Bakeshop CDO',
  message: 'Our orders come from Messenger and Viber and we lose track of follow-ups every week.',
};

const browser = await chromium.launch();
async function open(viewport = { width: 1280, height: 860 }, extra = {}) {
  const ctx = await browser.newContext({ viewport, ...extra });
  const ga = [];
  await ctx.route(
    'https://www.googletagmanager.com/**',
    (r) => (ga.push(r.request().url()), r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }))
  );
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on(
    'response',
    (r) =>
      r.url().startsWith(BASE) &&
      r.status() >= 400 &&
      !r.url().includes('/api/') &&
      errors.push(`${r.status()} ${r.url()}`)
  );
  return { ctx, page, errors, ga };
}
const events = (page) => page.evaluate(() => window.ppEventLog || []);
const consent = (page, v) => page.evaluate((v) => localStorage.setItem('pp-analytics-consent', v), v);

// ---------------------------------------------------------------- every page: loads, SEO basics, internal links
{
  const { ctx, page, errors } = await open();
  const internal = new Set();
  for (const p of PAGES) {
    errors.length = 0;
    const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
    const h1 = await page.locator('h1').count();
    const title = await page.title();
    const desc = (await page.locator('meta[name=description]').getAttribute('content')) || '';
    const canon = await page.locator('link[rel=canonical]').getAttribute('href');
    check(
      `page ${p}: 200, one H1, title, description, canonical, no errors`,
      res.status() === 200 &&
        h1 === 1 &&
        title &&
        desc.length > 20 &&
        desc.length <= 170 &&
        canon?.startsWith('https://promdipreneur.com'),
      `h1=${h1} desc=${desc.length} ${errors.join(' ')}`
    );
    for (const href of await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')))) {
      // /go/ links are outbound redirects (checked separately below)
      if (href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/go/'))
        internal.add(href.split('#')[0] || '/');
    }
  }
  const broken = [];
  for (const href of internal) {
    // redirect: 'manual' so a link that only works via a redirect (stale path) is flagged too
    const r = await fetch(BASE + href, { redirect: 'manual' });
    if (r.status !== 200) broken.push(`${href}=${r.status}`);
  }
  check(
    `links: all ${internal.size} internal link targets return 200 directly (no stale redirected paths)`,
    broken.length === 0,
    broken.join(' ')
  );

  // 404 page: real status, and every link has visible text (catches undefined labels)
  const r404 = await page.goto(BASE + '/this-page-does-not-exist');
  const empty404 = await page.$$eval('main a', (as) => as.filter((a) => !a.textContent.trim()).length);
  check(
    '404: returns 404 with working, labelled links',
    r404.status() === 404 && empty404 === 0 && (await page.locator('main a').count()) === 3
  );

  // Addendum 1: old /discovery path and every /go/ destination redirect correctly
  {
    const r = await fetch(BASE + '/discovery', { redirect: 'manual' });
    check('redirect: /discovery → /diagnostic (301)', r.status === 301 && r.headers.get('location') === '/diagnostic');
    const want = {
      dst_discovery: 'https://promdipreneur-diagnostic-page.netlify.app/',
      dst_messenger: 'https://m.me/Promdipreneur',
      dst_portfolio: 'https://portfolio.promdipreneur.com/',
      dst_linkedin_allan: 'https://www.linkedin.com/in/allan-asuncion-39878434/',
      dst_facebook_page: 'https://www.facebook.com/Promdipreneur',
    };
    const bad = [];
    for (const [id, url] of Object.entries(want)) {
      const g = await fetch(`${BASE}/go/${id}`, { redirect: 'manual' });
      if (g.status !== 302 || g.headers.get('location') !== url)
        bad.push(`${id}=${g.status} ${g.headers.get('location')}`);
    }
    check('redirect: /go/ ids (Addendum 1 §3) → the right destinations (302)', bad.length === 0, bad.join(' '));
  }
  // Rebuild v1 §4: redirects
  {
    const r = await fetch(BASE + '/business-improvement', { redirect: 'manual' });
    check(
      'redirect: /business-improvement → /manual-to-ai (301)',
      r.status === 301 && r.headers.get('location') === '/manual-to-ai'
    );
    const g = await fetch(BASE + '/go/dst_beyond_chatgpt', { redirect: 'manual' });
    check(
      'redirect: /go/dst_beyond_chatgpt → /beyond-chatgpt',
      g.status === 302 && g.headers.get('location') === '/beyond-chatgpt'
    );
  }
  // Navigation (Rebuild v1 §4)
  await page.goto(BASE + '/');
  const navLinks = await page
    .locator('nav[aria-label=Main] a')
    .evaluateAll((as) => as.map((a) => `${a.textContent.trim()}=${a.getAttribute('href')}`));
  check(
    'nav (Rebuild v1): Manual → AI, AI LEAP, Our Work, About',
    JSON.stringify(navLinks) ===
      JSON.stringify(['Manual → AI=/manual-to-ai', 'AI LEAP=/ai-leap', 'Our Work=/our-work', 'About=/about']),
    JSON.stringify(navLinks)
  );
  check(
    'nav: primary "Book Beyond ChatGPT" → /beyond-chatgpt; small check-up link → /diagnostic; Messenger icon',
    (await page.locator('header a.btn-bright[data-placement=header]').getAttribute('href')) === '/beyond-chatgpt' &&
      (await page.locator('header a.btn-bright[data-placement=header]').innerText()).includes('Beyond ChatGPT') &&
      (await page.locator('header a[data-event=checkup_click][data-placement=header]').getAttribute('href')) ===
        '/diagnostic' &&
      (await page.locator('header a[data-dest=messenger][data-placement=header]').getAttribute('href')) ===
        '/go/dst_messenger'
  );

  // Brand + content rules on the rendered homepage
  const body = await page.locator('body').innerText();
  const html = await page.content();
  check(
    'brand: "Business & AI Solutions" shown next to the logo, no retired terms',
    html.includes('Business &amp; AI Solutions') && !/\bBASA\b|Solutions Architect|Automation Implementer/i.test(body)
  );
  check(
    'home (Rebuild v1): H1 "Manual → AI", hero CTA → /beyond-chatgpt, secondary → /diagnostic',
    (await page.locator('h1').innerText()).replace(/\s+/g, ' ').includes('Manual') &&
      (await page.locator('a[data-placement=home_hero][href="/beyond-chatgpt"]').count()) === 1 &&
      (await page.locator('a[data-placement=home_hero][href="/diagnostic"]').count()) === 1
  );
  check(
    'linked site: no SalesAssist, Digital Store, ebook popup, Tagalog hero or ₱ anywhere on Home',
    !/SalesAssist|Digital Store|Kulang ka|₱/.test(body) &&
      !html.includes('href="/salesassist"') &&
      !html.includes('href="/products"') &&
      !html.includes('/resources/free-ebook') &&
      (await page.locator('#pp-ebook-popup, [data-ebook-popup]').count()) === 0
  );
  check(
    'home: journey diagram (HTML, with a text equivalent), two ways, 3 proof cards, final CTA',
    (await page.locator('[data-journey]').count()) === 1 &&
      (await page.locator('[data-journey] figcaption').innerText()).includes('Review') &&
      (await page.locator('a[data-placement=home_ways]').count()) === 2 &&
      (await page.locator('#proof-title + div > article').count()) === 3 &&
      (await page.locator('a[data-placement=home_final][href="/beyond-chatgpt"]').count()) === 1
  );
  check(
    'footer (Rebuild v1): name, slogan, program links, contact, operator line, OpenAI note, no store/SalesAssist',
    await page
      .locator('footer')
      .evaluate(
        (f) =>
          f.innerText.includes('PromdiPreneur Business & AI Solutions') &&
          f.innerText.includes('Smarter Systems. Better Business.') &&
          f.innerText.includes('Operated by AJDA Enterprises, Inc.') &&
          f.innerText.includes('ChatGPT is a trademark of OpenAI') &&
          ['/manual-to-ai', '/ai-leap', '/beyond-chatgpt', '/our-work', '/about', '/diagnostic', '/privacy', '/terms']
            .map((h) => !!f.querySelector(`a[href="${h}"]`))
            .every(Boolean) &&
          !f.querySelector('a[href="/salesassist"], a[href="/products"], a[data-dest=shop]')
      )
  );
  check(
    'SEO: Organization + Service JSON-LD (valid JSON), OG image, no rating schema',
    await page.evaluate(() => {
      const j = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
      const types = j['@graph'].map((x) => x['@type']);
      return (
        types.includes('Organization') &&
        types.filter((t) => t === 'Service').length === 2 &&
        !JSON.stringify(j).includes('Rating') &&
        !!document.querySelector('meta[property="og:image"]')?.content
      );
    })
  );
  // Legacy pages: live, noindex, out of the sitemap
  {
    const bad = [];
    for (const p of ['/salesassist', '/products', '/resources/free-ebook', '/diagnostic']) {
      await page.goto(BASE + p);
      const robots = (await page.locator('meta[name=robots]').getAttribute('content')) || '';
      if (!robots.includes('noindex')) bad.push(p);
    }
    const sm = await (await fetch(BASE + '/sitemap-0.xml')).text();
    const inMap = ['salesassist', 'products', 'resources', 'diagnostic', 'contact'].filter((x) => sm.includes(`/${x}`));
    const want = ['/beyond-chatgpt', '/manual-to-ai', '/ai-leap', '/our-work', '/about'].filter((x) => !sm.includes(x));
    check(
      'legacy pages live + noindex; sitemap has the new pages and none of the legacy ones',
      bad.length === 0 && inMap.length === 0 && want.length === 0,
      `noindex missing: ${bad} | in sitemap: ${inMap} | missing: ${want}`
    );
  }
  await page.goto(BASE + '/');
  check(
    'logo: keeps its 480:214 aspect ratio',
    await page
      .locator('header img')
      .first()
      .evaluate(
        (i) =>
          Math.abs(i.getBoundingClientRect().width / i.getBoundingClientRect().height - 480 / 214) < 0.04 &&
          i.naturalWidth > 0
      )
  );
  await ctx.close();
}

// ---------------------------------------------------------------- outbound destinations + UTM + analytics consent
{
  const { ctx, page, ga } = await open();
  await page.goto(`${BASE}/products?utm_source=facebook&utm_medium=paid_social&utm_campaign=qa-oct&fbclid=NOPE`);
  check(
    'analytics: consent banner appears (ID configured); nothing loaded before a choice',
    (await page.locator('#pp-consent').isVisible()) && ga.length === 0
  );
  const want = {
    shop: 'https://shop.promdipreneur.com/products-list',
    kits: 'https://kits.promdipreneur.com/',
    payroll: 'https://payroll.promdipreneur.com/',
    payrollDemo: 'https://payroll.promdipreneur.com/payroll-demo',
  };
  for (const [dest, url] of Object.entries(want)) {
    const href = await page.locator(`a[data-dest=${dest}]`).first().getAttribute('href');
    const u = new URL(href, BASE);
    const hop = await fetch(u, { redirect: 'manual' });
    const loc = new URL(hop.headers.get('location') || 'about:blank');
    check(
      `link: ${dest} → /go/ → ${url} + forwarded UTMs, no fbclid`,
      u.pathname.startsWith('/go/dst_') &&
        hop.status === 302 &&
        `${loc.origin}${loc.pathname}` === url &&
        loc.searchParams.get('utm_campaign') === 'qa-oct' &&
        !loc.searchParams.has('fbclid'),
      `${href} -> ${hop.status} ${loc}`
    );
  }
  const ext = await page.$$eval(
    'a[target=_blank]',
    (as) => as.filter((a) => !(a.rel || '').includes('noopener')).length
  );
  check('links: every new-tab link has rel=noopener', ext === 0);
  await page.locator('#pp-consent [data-consent=granted]').click();
  check(
    'analytics: gtag.js requested only after Allow',
    ga.some((u) => u.includes('id=G-TEST123456'))
  );
  for (const [dest, ev] of [
    ['shop', 'outbound_shop_click'],
    ['kits', 'outbound_cleaning_kits_click'],
    ['payroll', 'outbound_payroll_click'],
  ]) {
    const [pop] = await Promise.all([
      ctx.waitForEvent('page'),
      page.locator(`.pp-card a[data-dest=${dest}]`).first().click(),
    ]);
    await pop.close();
    const e = (await events(page)).filter((x) => x[0] === ev);
    check(
      `analytics: ${ev} with placement=products`,
      e.length === 1 && e[0][1].placement === 'products',
      JSON.stringify(e)
    );
  }
  await page.goto(BASE + '/our-work');
  check(
    'our-work (Rebuild v1 §5.5): verified cases only (MinBizCon, Socri, Fresh Start), founder-reported label',
    (await page.locator('main h2').allInnerTexts()).join('|').includes('35th Mindanao Business Conference') &&
      !(await page.locator('main').innerText()).includes('K-Egg') &&
      (await page.locator('main').innerText()).includes('Founder-reported gross sales, not profit') &&
      (await page.locator('main a[data-dest=portfolio]').getAttribute('href')) === '/go/dst_portfolio'
  );
  // Website v2: Messenger clicks and Book-a-call clicks are separate events (navigation blocked so the log survives).
  await page.goto(BASE + '/');
  await page.evaluate(() => window.addEventListener('click', (e) => e.preventDefault()));
  await page.locator('a[data-placement=home_hero][href="/beyond-chatgpt"]').click();
  await page.locator('a[data-placement=home_hero][href="/diagnostic"]').click();
  await page.locator('footer a[data-dest=messenger]').click();
  {
    const ev = await events(page);
    const pick = (n) => ev.filter((x) => x[0] === n).map((x) => x[1].placement);
    check(
      'analytics: cta_beyond_chatgpt_click, checkup_click and contact_messenger_click fire once with location',
      JSON.stringify(pick('cta_beyond_chatgpt_click')) === '["home_hero"]' &&
        JSON.stringify(pick('checkup_click')) === '["home_hero"]' &&
        JSON.stringify(pick('contact_messenger_click')) === '["footer"]',
      JSON.stringify(ev)
    );
  }
  check(
    'links: legacy flyer and international booking widget not linked anywhere',
    !(await page.content()).includes('run.app') && !(await page.content()).includes('ireOpOYGzupk7E9wo3zy')
  );
  await ctx.close();
}

// ---------------------------------------------------------------- contact form: real pipeline
async function submitInquiry(page) {
  await page.fill('#f-name', PII.name);
  await page.fill('#f-email', PII.email);
  await page.fill('#f-businessName', PII.business);
  await page.fill('#f-message', PII.message);
  await page.check('#f-consent');
  await page.waitForTimeout(2600);
  await page.getByRole('button', { name: 'Send My Question' }).click();
}
{
  clear();
  await mode('mail=capture&guide=inactive&reset=1');
  const { ctx, page } = await open({ width: 390, height: 844 }, { isMobile: true, hasTouch: true });
  await page.goto(`${BASE}/contact?utm_source=facebook&utm_campaign=qa-form`);
  await consent(page, 'granted');
  await page.reload();
  await page.getByRole('button', { name: 'Send My Question' }).click();
  check(
    'contact: empty submit → focused error summary, nothing sent',
    (await page.locator('#pp-inquiry-summary').isVisible()) &&
      (await page.evaluate(() => document.activeElement?.id)) === 'pp-inquiry-summary' &&
      read('inquiries').length === 0
  );
  check(
    'contact: Diagnostic block links to /diagnostic (no invented calendar URL)',
    (await page.locator('#diagnostic a').getAttribute('href')) === '/diagnostic'
  );
  await page.check('input[value=messenger]');
  check(
    'contact: Messenger choice explains the visitor starts the chat',
    await page.locator('#f-messenger-note').isVisible()
  );
  await page.check('input[value=email]');
  await Promise.all([page.waitForURL('**/thank-you'), submitInquiry(page)]);
  const recs = read('inquiries');
  const mails = read('outbox');
  check(
    'contact success: /thank-you only after record stored + email accepted',
    page.url().endsWith('/thank-you') && recs[0]?.status === 'notified' && mails.length === 1,
    recs[0]?.status
  );
  check(
    'contact success: email to admin@, reply-to visitor, subject format',
    mails[0]?.to === 'admin@promdipreneur.com' &&
      mails[0]?.replyTo === PII.email &&
      mails[0]?.subject === `[PromdiPreneur] New Business Question — ${PII.business}`
  );
  check(
    'contact success: UTM + landing page stored; no CRM step (GoHighLevel removed)',
    recs[0]?.source.utm_campaign === 'qa-form' && !('crmStatus' in recs[0])
  );
  const ev = await events(page);
  await page.goto(BASE + '/contact');
  check(
    'analytics: no PII in any event payload',
    ![PII.name, PII.email, PII.business, PII.message.slice(0, 25)].some((s) => JSON.stringify(ev).includes(s))
  );
  await ctx.close();
}
for (const [label, q, txt] of [
  ['mail outage', 'mail=fail', 'didn’t go through'],
  ['form not configured', 'mail=unconfigured', 'isn’t accepting messages'],
]) {
  clear();
  await mode(`${q}&reset=1`);
  const { ctx, page } = await open();
  await page.goto(BASE + '/contact');
  await submitInquiry(page);
  await page.locator('#pp-inquiry-error').waitFor({ state: 'visible' });
  const t = await page.locator('#pp-inquiry-error').innerText();
  check(
    `${label}: stays on page, says NOT sent, offers retry + Messenger + email`,
    page.url().endsWith('/contact') &&
      t.includes('was not sent') &&
      t.includes(txt) &&
      (await page.locator('#pp-inquiry-error a').count()) === 2
  );
  if (label === 'mail outage') {
    check('mail outage: record kept as notify_failed (nothing lost)', read('inquiries')[0]?.status === 'notify_failed');
    await page.locator('#pp-inquiry').screenshot({ path: join(out, 'contact-failure-state.png') });
  }
  await ctx.close();
}
{
  clear();
  await mode('mail=capture&reset=1');
  const post = (b, ip = '198.51.100.7') =>
    fetch(`${BASE}/api/inquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-test-ip': ip },
      body: JSON.stringify(b),
    });
  const body = {
    name: 'Bot',
    email: 'bot@example.com',
    message: 'Buy cheap followers now please',
    privacyConsent: true,
    elapsedMs: 9000,
    source: { landingPage: BASE },
  };
  check(
    'spam: honeypot discarded silently',
    (await post({ ...body, pp_extra_info: 'x' })).status === 200 && read('inquiries').length === 0
  );
  check('spam: instant submission rejected (422)', (await post({ ...body, elapsedMs: 100 })).status === 422);
  const s = [];
  for (let i = 0; i < 6; i++) s.push((await post(body, '198.51.100.9')).status);
  check('rate limit: 6th submission in an hour → 429', s.join() === '200,200,200,200,200,429', s.join());
}

// ---------------------------------------------------------------- Beyond ChatGPT form + AI LEAP self-check (Rebuild v1)
{
  const { ctx, page } = await open();
  await mode('seminar=inactive&reset=1');
  clear();
  await page.goto(BASE + '/beyond-chatgpt');
  const formLive = (await page.locator('#pp-seminar').count()) === 1;
  if (!formLive) {
    // Default build (PUBLIC_SEMINAR_FORM_LIVE unset): interim email/Messenger card, no form, no API call.
    const mail = await page.locator('#request a[data-request-email]').getAttribute('href');
    check(
      'seminar request (form not connected yet): email card to admin@ with subject + Messenger link, no form',
      mail?.startsWith('mailto:admin@promdipreneur.com?subject=Beyond%20ChatGPT%20seminar%20request') &&
        (await page.locator('#request a[data-placement=seminar_request][href*="/go/"]').count()) === 1
    );
    await page.goto(BASE + '/diagnostic');
    check(
      'diagnostic (booking not connected yet): email card + Messenger, no calendar, no form',
      (await page.locator('iframe').count()) === 0 &&
        (await page.locator('a[data-request-email][data-placement=diagnostic_request]').count()) === 1
    );
  } else {
    await page.locator('#pp-seminar button[type=submit]').click();
    check(
      'seminar form: empty submit → error summary + 7 field errors, nothing sent',
      (await page.locator('#pp-seminar-summary').isVisible()) &&
        (await page.locator('#pp-seminar [aria-invalid=true]').count()) === 7 &&
        read('sheet').length === 0
    );
    const fill = async () => {
      await page.fill('#s-fullName', 'Ana QA Cruz');
      await page.fill('#s-jobTitle', 'General Manager');
      await page.fill('#s-organization', 'QA Multi-Purpose Cooperative');
      await page.selectOption('#s-orgType', 'Cooperative');
      await page.fill('#s-sites', '12');
      await page.fill('#s-email', 'ana.qa@example.coop');
      await page.fill('#s-mobile', '0917 123 4567');
      await page.check('#s-consent');
    };
    await fill();
    await page.locator('#pp-seminar button[type=submit]').click();
    await page.locator('#pp-seminar-error').waitFor({ state: 'visible' });
    check(
      'seminar form: switched OFF (default) → honest "not sent" + email/Messenger, nothing saved',
      (await page.locator('#pp-seminar-error').innerText()).includes('not sent') &&
        (await page.locator('#pp-seminar-thanks').isHidden()) &&
        read('sheet').length === 0
    );
    await mode('seminar=fail&reset=1');
    const [failResp] = await Promise.all([
      page.waitForResponse((r) => r.url().endsWith('/api/seminar-request')),
      page.locator('#pp-seminar button[type=submit]').click(),
    ]);
    await page.locator('#pp-seminar-error').waitFor({ state: 'visible' });
    check(
      'seminar form: sheet not confirming → 502 + "not sent", never a thank-you',
      failResp.status() === 502 && (await page.locator('#pp-seminar-thanks').isHidden()) && read('sheet').length === 0
    );
    await mode('seminar=active&reset=1');
    await page.locator('#pp-seminar button[type=submit]').click();
    await page.locator('#pp-seminar-thanks').waitFor({ state: 'visible' });
    const sent = read('sheet');
    check(
      'seminar form: switched ON → thank-you state; one Google Sheet row with every answer',
      (await page.locator('#pp-seminar-thanks').innerText()).includes('within one business day') &&
        sent.length === 1 &&
        sent[0].form === 'beyond-chatgpt-request' &&
        sent[0].orgType === 'Cooperative' &&
        sent[0].note.includes('Branches or sites: 12'),
      JSON.stringify(sent[0])
    );
    const hp = await fetch(BASE + '/api/seminar-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pp_extra_info: 'bot', fullName: 'x' }),
    });
    check('seminar form: honeypot answers ok but sends nothing', hp.status === 200 && read('sheet').length === 1);
    await mode('seminar=inactive&reset=1');
  }

  await page.goto(BASE + '/ai-leap');
  await page.locator('#pp-selfcheck button[type=submit]').click();
  const hint = await page.locator('#pp-selfcheck-hint').isVisible();
  for (const [i, a] of ['yes', 'yes', 'no', 'no'].entries()) await page.check(`input[name=q${i}][value=${a}]`);
  await page.locator('#pp-selfcheck button[type=submit]').click();
  check(
    'AI LEAP self-check: asks for all answers; first "No" (question 3) → Automate; client-side only',
    hint && (await page.locator('#pp-selfcheck-result [data-stage]').innerText()) === 'Automate'
  );
  check(
    'journey diagrams: 1 on /ai-leap with a text equivalent; stacked on phones',
    (await page.locator('[data-journey]').count()) === 1 &&
      (await page.locator('[data-journey] figcaption').innerText()).includes('Start at any stage')
  );
  await ctx.close();
  const m = await open({ width: 390, height: 844 });
  await m.page.goto(BASE + '/manual-to-ai');
  const boxes = await m.page
    .locator('[data-journey] .jd-card')
    .evaluateAll((els) => els.slice(0, 3).map((e) => Math.round(e.getBoundingClientRect().top)));
  check(
    'journey diagram: stacked vertically on a 390px phone',
    boxes[0] < boxes[1] && boxes[1] < boxes[2],
    boxes.join()
  );
  await m.ctx.close();
}

// ---------------------------------------------------------------- free ebook: real asset, inactive, honest
{
  clear();
  await mode('guide=inactive&reset=1');
  const { ctx, page } = await open({ width: 390, height: 844 }, { isMobile: true, hasTouch: true });
  await page.goto(BASE + '/resources/free-ebook');
  check(
    'ebook page: addendum H1 + exact title + real cover image loads',
    (await page.locator('h1').innerText()) === 'Opening a Business? Start with These 109 Practical Checks.' &&
      (await page.locator('main').innerText()).includes('The Business Opening Checklist PH') &&
      (await page
        .locator('img[alt*="Cover of the free ebook"]')
        .first()
        .evaluate((i) => i.complete && i.naturalWidth > 0))
  );
  const inside = await page.locator('#inside').innerText();
  check(
    'ebook page: all 7 stages listed by name',
    (await page.locator('#inside ol li').count()) === 7 &&
      [
        'Before You Register',
        'Navigate Business Registration',
        'Before You Rent',
        'Capital & Logistics',
        'Before You Hire',
        'Before You Sell',
        'Before You Spend Your First Peso',
      ].every((t) => inside.includes(t))
  );
  check(
    'ebook page: legal/compliance trust note present',
    (await page.locator('main').innerText()).includes('not legal, accounting or compliance advice')
  );
  check(
    'ebook form: First name, Email, Business type; marketing checkbox optional and NOT pre-checked',
    (await page.locator('#e-firstName, #e-email, #e-businessType').count()) === 3 &&
      !(await page.locator('input[name=marketingConsent]').isChecked()) &&
      !(await page.locator('input[name=marketingConsent]').getAttribute('required'))
  );
  check(
    'ebook form INACTIVE: says nothing is collected; every control disabled',
    (await page.locator('#pp-ebook').innerText()).includes('Nothing is collected or sent from this form yet') &&
      (await page.locator('#pp-ebook input:enabled, #pp-ebook select:enabled, #pp-ebook button:enabled').count()) === 0
  );
  check(
    'ebook: no PDF/download link anywhere while inactive (no fake download)',
    (await page.locator('a[href$=".pdf"], a[download]').count()) === 0
  );
  check(
    'ebook: secondary CTA → All Services menu on Home',
    (await page
      .locator('a', { hasText: 'Explore What PromdiPreneur Can Build for My Business' })
      .getAttribute('href')) === '/#services'
  );
  await page.screenshot({ path: join(out, 'ebook-mobile.png'), fullPage: false });
  const api = await fetch(`${BASE}/api/guide-request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ firstName: 'A', email: 'a@b.co', businessType: 'Other' }),
  });
  check(
    'ebook API: inactive → 503, nothing saved',
    api.status === 503 && (await api.json()).error === 'inactive' && read('leads').length === 0
  );
  const pdf = await fetch(BASE + '/resources/promdipreneur-business-opening-checklist-ph.pdf', { redirect: 'manual' });
  check('ebook PDF: in the repo but NOT published while the ebook is inactive (no early download)', pdf.status === 404);
  await page.goto(BASE + '/resources/free-ebook/thank-you');
  const ty = await page.locator('main').innerText();
  check(
    'ebook thank-you while inactive: says nothing was sent; no "check your email", no download',
    ty.includes('Nothing has been sent') &&
      !/check your email/i.test(ty) &&
      (await page.locator('a[href$=".pdf"]').count()) === 0
  );
  await page.goto(BASE + '/resources');
  check(
    'resources: features the ebook with its real title → ebook page',
    (await page.locator('main h2').first().innerText()) === 'The Business Opening Checklist PH' &&
      (await page.locator('main a', { hasText: 'Get Free Guide' }).getAttribute('href')) === '/resources/free-ebook'
  );
  for (const [from, to] of [
    ['/free-guide', '/resources/free-ebook'],
    ['/work', '/our-work'],
    ['/services', '/#services'],
    ['/growth-services', '/salesassist#services'],
  ]) {
    const r = await fetch(BASE + from, { redirect: 'manual' });
    check(
      `redirect: ${from} → ${to} (relative 301, never to the live domain)`,
      r.status === 301 && r.headers.get('location') === to
    );
  }
  await mode('guide=active&reset=1');
  const post = (b) =>
    fetch(`${BASE}/api/guide-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(b),
    });
  const ok = await post({
    firstName: 'Ana',
    email: 'ana@example.com',
    businessType: 'Water refilling station',
    source: { utm_source: 'facebook' },
  });
  const g = read('leads')[0];
  check(
    'ebook API (when activated in QA): one lead, tag "LM | Ebook", business type, marketing_consent=no by default',
    ok.status === 200 &&
      read('leads').length === 1 &&
      g?.tags?.length === 1 &&
      g.tags[0] === 'LM | Ebook' &&
      g.fields?.business_type === 'Water refilling station' &&
      g.fields?.marketing_consent === 'no'
  );
  await mode('guide=inactive&reset=1');
  await ctx.close();
}

// ---------------------------------------------------------------- mobile, keyboard, responsive, accessibility
{
  const { ctx, page } = await open({ width: 390, height: 844 }, { isMobile: true, hasTouch: true });
  await page.goto(BASE + '/');
  await consent(page, 'denied');
  await page.reload();
  await page.screenshot({ path: join(out, 'mobile-home-hero.png') });
  check(
    'mobile: H1 and the Beyond ChatGPT CTA visible on the first screen',
    await page.evaluate(() => {
      const h = document.querySelector('h1').getBoundingClientRect();
      const c = document.querySelector('header a.btn-bright[data-placement=header]').getBoundingClientRect();
      return h.bottom <= innerHeight && c.width > 0 && c.bottom <= innerHeight;
    })
  );
  await page.keyboard.press('Tab');
  check(
    'keyboard: first Tab = "Skip to content"',
    (await page.evaluate(() => document.activeElement?.textContent?.trim())) === 'Skip to content'
  );
  await page.locator('#pp-menu-toggle').click();
  check(
    'mobile menu: opens with aria-expanded, lists the program links + Beyond ChatGPT + check-up',
    (await page.locator('#pp-menu-toggle').getAttribute('aria-expanded')) === 'true' &&
      (await page.locator('#pp-mobile-nav a', { hasText: 'AI LEAP' }).isVisible()) &&
      (await page.locator('#pp-mobile-nav a[data-placement=mobile_nav][href="/beyond-chatgpt"]').count()) === 1 &&
      (await page.locator('#pp-mobile-nav a[data-placement=mobile_nav][href="/diagnostic"]').count()) === 1
  );
  check(
    'mobile: sticky bar on phones: Message us → m.me + Book Beyond ChatGPT → /beyond-chatgpt',
    (await page.locator('a[data-dest=messenger][data-placement=sticky_mobile]').isVisible()) &&
      (await page.locator('a[data-dest=messenger][data-placement=sticky_mobile]').getAttribute('href')) ===
        '/go/dst_messenger' &&
      (await page.locator('a[data-placement=sticky_mobile][href="/beyond-chatgpt"]').isVisible())
  );
  await page.screenshot({ path: join(out, 'mobile-menu-open.png') });
  await page.keyboard.press('Escape');
  check(
    'mobile menu: Escape closes and returns focus to toggle',
    (await page.locator('#pp-mobile-nav').isHidden()) &&
      (await page.evaluate(() => document.activeElement?.id)) === 'pp-menu-toggle'
  );
  await ctx.close();

  const widths = [320, 360, 390, 768, 1024, 1280, 1440, 1920];
  const overflow = [];
  for (const w of widths) {
    const c = await browser.newContext({ viewport: { width: w, height: 900 } });
    const p = await c.newPage();
    for (const path of PAGES) {
      await p.goto(BASE + path);
      const sw = await p.evaluate(() => document.documentElement.scrollWidth);
      if (sw > w) overflow.push(`${path}@${w}=${sw}`);
    }
    await c.close();
  }
  check(
    `responsive: no horizontal scroll on ${PAGES.length} pages at ${widths.join('/')}px`,
    overflow.length === 0,
    overflow.join(' ')
  );

  const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
  for (const vp of [
    { width: 1280, height: 900 },
    { width: 390, height: 844 },
  ]) {
    const bad = [];
    const c = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' });
    const p = await c.newPage();
    await p.goto(BASE + '/');
    await consent(p, 'denied');
    for (const path of PAGES) {
      await p.goto(BASE + path);
      await p.addScriptTag({ content: axe });
      const r = await p.evaluate(() =>
        window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] })
      );
      r.violations.forEach((v) => bad.push(`${path}:${v.id}(${v.impact})x${v.nodes.length} ${v.nodes[0]?.target}`));
    }
    check(`a11y (axe WCAG 2.2 AA + best practice) on all pages @${vp.width}px`, bad.length === 0, bad.join(' | '));
    await c.close();
  }
}

// ---------------------------------------------------------------- screenshots for review
{
  const c = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await c.newPage();
  await p.goto(BASE + '/');
  await consent(p, 'denied');
  for (const path of [
    '/',
    '/salesassist',
    '/business-improvement',
    '/our-work',
    '/products',
    '/about',
    '/resources/free-ebook',
    '/diagnostic',
    '/contact',
  ]) {
    await p.goto(BASE + path, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
    await p.waitForTimeout(500);
    await p.screenshot({
      path: join(out, `desktop${path === '/' ? '-home' : path.replace(/\//g, '-')}.png`),
      fullPage: true,
    });
  }
  await c.close();
}

await browser.close();
const failed = results.filter((r) => !r.ok);
writeFileSync(
  join(out, 'qa-results.json'),
  JSON.stringify(
    {
      base: BASE,
      ranAt: new Date().toISOString(),
      passed: results.length - failed.length,
      failed: failed.length,
      results,
    },
    null,
    2
  )
);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
