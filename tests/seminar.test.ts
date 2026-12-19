// Beyond ChatGPT seminar request endpoint. Run: npm run test:api
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleSeminarRequest, SEMINAR_TAG, type SeminarDeps } from '../server/seminar.ts';
import { buildUpsertBody, upsertGhlContact, type GhlContact } from '../server/ghl.ts';

const good = {
  fullName: 'Ana Maria Cruz',
  jobTitle: 'General Manager',
  organization: 'Sample Multi-Purpose Cooperative',
  orgType: 'Cooperative',
  sites: '12',
  employees: '200–499',
  email: 'Ana@Example.coop',
  mobile: '0917 123 4567',
  format: 'On-site',
  month: '2027-02',
  attendees: '15',
  goal: 'Where AI can speed up loan processing safely.',
  consent: true,
  source: { landingPage: 'https://promdipreneur.com/beyond-chatgpt' },
};

function deps(over: Partial<SeminarDeps> = {}) {
  const sent: GhlContact[] = [];
  let n = 0;
  const d: SeminarDeps = {
    active: true,
    upsert: async (c) => (sent.push(c), 'id1'),
    rateLimit: { hit: async () => ++n },
    hashIp: async () => 'h',
    now: () => new Date('2027-01-05T02:00:00Z'),
    ...over,
  };
  return { d, sent };
}

test('seminar: INACTIVE by default refuses and sends nothing', async () => {
  const { d, sent } = deps({ active: false });
  const r = await handleSeminarRequest(good, '1.1.1.1', d);
  assert.deepEqual([r.status, r.body], [503, { ok: false, error: 'inactive' }]);
  assert.equal(sent.length, 0);
});

test('seminar: valid request upserts one tagged contact with a full note', async () => {
  const { d, sent } = deps();
  const r = await handleSeminarRequest(good, '1.1.1.1', d);
  assert.equal(r.status, 200);
  assert.equal(sent.length, 1);
  const c = sent[0];
  assert.deepEqual([c.firstName, c.lastName, c.email], ['Ana', 'Maria Cruz', 'ana@example.coop']);
  assert.deepEqual(c.tags, [SEMINAR_TAG, 'org: cooperative']);
  assert.equal(c.companyName, 'Sample Multi-Purpose Cooperative');
  assert.match(c.note!, /Branches or sites: 12/);
  assert.match(c.note!, /Consent: seminar-form-v1/);
});

test('seminar: missing required fields and no consent are rejected with field errors', async () => {
  const { d, sent } = deps();
  const r = await handleSeminarRequest({ ...good, jobTitle: '', orgType: 'Bank', consent: 'yes' }, '1', d);
  assert.equal(r.status, 400);
  assert.deepEqual(Object.keys((r.body as { fields: object }).fields).sort(), ['consent', 'jobTitle', 'orgType']);
  assert.equal(sent.length, 0);
});

test('seminar: honeypot answers ok and sends nothing', async () => {
  const { d, sent } = deps();
  const r = await handleSeminarRequest({ ...good, pp_extra_info: 'spam' }, '1', d);
  assert.equal(r.status, 200);
  assert.equal(sent.length, 0);
});

test('seminar: sixth request from one IP in an hour is rate limited', async () => {
  const { d } = deps();
  for (let i = 0; i < 5; i++) assert.equal((await handleSeminarRequest(good, '1', d)).status, 200);
  assert.equal((await handleSeminarRequest(good, '1', d)).status, 429);
});

test('seminar: GHL failure is never reported as success', async () => {
  const { d } = deps({ upsert: async () => Promise.reject(new Error('down')) });
  const r = await handleSeminarRequest(good, '1', d);
  assert.deepEqual([r.status, r.body], [502, { ok: false, error: 'crm_failed' }]);
});

test('ghl: phone and last name go in the upsert body; the note is posted after the upsert', async () => {
  const cfg = { token: 't', locationId: 'loc', fieldMap: { x: 'y' } };
  const body = buildUpsertBody(
    { firstName: 'Ana', lastName: 'Cruz', email: 'a@b.co', phone: '0917', tags: ['t'], source: 's' },
    cfg
  );
  assert.equal(body.phone, '0917');
  assert.equal(body.lastName, 'Cruz');
  const calls: string[] = [];
  const fake = (async (url: string) => {
    calls.push(String(url));
    return new Response(JSON.stringify({ contact: { id: 'c1' } }), { status: 200 });
  }) as unknown as typeof fetch;
  const id = await upsertGhlContact(
    { firstName: 'Ana', email: 'a@b.co', tags: ['t'], source: 's', note: 'hello' },
    cfg,
    fake
  );
  assert.equal(id, 'c1');
  assert.deepEqual(calls, [
    'https://services.leadconnectorhq.com/contacts/upsert',
    'https://services.leadconnectorhq.com/contacts/c1/notes',
  ]);
});
