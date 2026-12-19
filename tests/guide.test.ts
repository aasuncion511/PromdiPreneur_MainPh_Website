// Free guide endpoint (legacy, parked). Run: npm run test:api
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleGuideRequest, EBOOK_TAG, LEAD_MAGNET_NAME, type GuideDeps, type LeadContact } from '../server/guide.ts';

const good = {
  firstName: 'Ana',
  email: 'Ana@Example.com',
  businessType: 'Café, restaurant or food stall',
  source: { utm_source: 'facebook', landingPage: 'https://promdipreneur.com/free-guide' },
};

function deps(over: Partial<GuideDeps> = {}) {
  const sent: LeadContact[] = [];
  let n = 0;
  const d: GuideDeps = {
    active: true,
    upsert: async (c) => (sent.push(c), 'id1'),
    rateLimit: { hit: async () => ++n },
    hashIp: async () => 'h',
    ...over,
  };
  return { d, sent };
}

test('ebook: INACTIVE by default refuses and saves nothing', async () => {
  const { d, sent } = deps({ active: false });
  const r = await handleGuideRequest(good, '1.1.1.1', d);
  assert.deepEqual([r.status, r.body], [503, { ok: false, error: 'inactive' }]);
  assert.equal(sent.length, 0);
});

test('ebook: active but no delivery system wired also refuses', async () => {
  const { d } = deps({ upsert: null });
  assert.equal((await handleGuideRequest(good, '1.1.1.1', d)).status, 503);
});

test('ebook: one upsert with single tag LM | Ebook, lead magnet name, business type, UTM', async () => {
  const { d, sent } = deps();
  const r = await handleGuideRequest(good, '1.1.1.1', d);
  assert.equal(r.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].email, 'ana@example.com');
  assert.deepEqual(sent[0].tags, [EBOOK_TAG]);
  assert.equal(EBOOK_TAG, 'LM | Ebook');
  assert.equal(sent[0].fields!.lead_magnet_name, LEAD_MAGNET_NAME);
  assert.equal(sent[0].fields!.business_type, 'Café, restaurant or food stall');
  assert.equal(sent[0].fields!.utm_source, 'facebook');
  assert.ok(!('opportunity' in sent[0]), 'no sales opportunity for a download');
});

test('ebook: marketing consent is optional, never assumed, and recorded with version + time', async () => {
  const { d, sent } = deps({ now: () => new Date('2026-10-31T00:00:00Z') });
  await handleGuideRequest(good, '1', d);
  await handleGuideRequest({ ...good, marketingConsent: 'true' }, '1', d);
  await handleGuideRequest({ ...good, marketingConsent: true }, '1', d);
  assert.deepEqual(
    sent.map((c) => c.fields!.marketing_consent),
    ['no', 'no', 'yes']
  );
  assert.equal(sent[2].fields!.consent_record, 'ebook-form-v1 | marketing=yes | 2026-10-31T00:00:00.000Z');
});

test('ebook: validation (business type must be from the list)', async () => {
  const { d, sent } = deps();
  const r = await handleGuideRequest({ ...good, businessType: 'Hacker', email: 'x' }, '1.1.1.1', d);
  assert.equal(r.status, 400);
  assert.equal(sent.length, 0);
  if (!r.body.ok) assert.deepEqual(Object.keys(r.body.fields!).sort(), ['businessType', 'email']);
});

test('ebook: pop-up (2 fields) works without business type, stored as "Not given"', async () => {
  const { d, sent } = deps();
  const noType: Record<string, unknown> = { ...good };
  delete noType.businessType;
  const r = await handleGuideRequest(noType, '1.1.1.1', d);
  assert.equal(r.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].fields!.business_type, 'Not given');
});

test('ebook: delivery failure is reported as failure, never success', async () => {
  const { d } = deps({
    upsert: async () => {
      throw new Error('down');
    },
  });
  const r = await handleGuideRequest(good, '1.1.1.1', d);
  assert.deepEqual([r.status, r.body], [502, { ok: false, error: 'save_failed' }]);
});

test('ebook: honeypot discarded, rate limit after 5', async () => {
  const { d, sent } = deps();
  assert.equal((await handleGuideRequest({ ...good, pp_extra_info: 'spam' }, '1', d)).status, 200);
  assert.equal(sent.length, 0);
  const s: number[] = [];
  for (let i = 0; i < 6; i++) s.push((await handleGuideRequest(good, '1', d)).status);
  assert.deepEqual(s, [200, 200, 200, 200, 200, 429]);
});
