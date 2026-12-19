// Beyond ChatGPT seminar request endpoint. Run: npm run test:api
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleSeminarRequest, SEMINAR_TAG, type SeminarDeps, type SeminarRow } from '../server/seminar.ts';
import { postToSheet, sheetConfigFromEnv } from '../server/sheets.ts';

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
  const sent: SeminarRow[] = [];
  let n = 0;
  const d: SeminarDeps = {
    active: true,
    save: async (row) => void sent.push(row),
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

test('seminar: valid request saves one sheet row with every answer and a full note', async () => {
  const { d, sent } = deps();
  const r = await handleSeminarRequest(good, '1.1.1.1', d);
  assert.equal(r.status, 200);
  assert.equal(sent.length, 1);
  const row = sent[0];
  assert.deepEqual([row.form, row.fullName, row.email], [SEMINAR_TAG, 'Ana Maria Cruz', 'ana@example.coop']);
  assert.deepEqual([row.orgType, row.sites, row.employees, row.month], ['Cooperative', '12', '200–499', '2027-02']);
  assert.equal(row.submittedAt, '2027-01-05T02:00:00.000Z');
  assert.equal(row.landingPage, 'https://promdipreneur.com/beyond-chatgpt');
  assert.match(row.consent, /^seminar-form-v1 \| 2027-01-05/);
  assert.match(row.note, /Branches or sites: 12/);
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

test('seminar: a sheet failure is never reported as success', async () => {
  const { d } = deps({ save: async () => Promise.reject(new Error('down')) });
  const r = await handleSeminarRequest(good, '1', d);
  assert.deepEqual([r.status, r.body], [502, { ok: false, error: 'save_failed' }]);
});

test('seminar: no sheet connected means inactive', async () => {
  const { d } = deps({ save: null });
  assert.equal((await handleSeminarRequest(good, '1', d)).status, 503);
});

const EXEC = 'https://script.google.com/macros/s/AKfy_abc-123/exec';

test('sheets: config needs a real Apps Script /exec URL and a 16+ char token', () => {
  const tok = 'x'.repeat(24);
  assert.deepEqual(sheetConfigFromEnv({ SEMINAR_SHEET_URL: EXEC, SHEET_SHARED_TOKEN: tok }, 'SEMINAR_SHEET_URL'), {
    url: EXEC,
    token: tok,
  });
  assert.equal(sheetConfigFromEnv({ SEMINAR_SHEET_URL: EXEC, SHEET_SHARED_TOKEN: 'short' }, 'SEMINAR_SHEET_URL'), null);
  assert.equal(
    sheetConfigFromEnv(
      { SEMINAR_SHEET_URL: 'https://evil.example/exec', SHEET_SHARED_TOKEN: tok },
      'SEMINAR_SHEET_URL'
    ),
    null
  );
  assert.equal(sheetConfigFromEnv({}, 'SEMINAR_SHEET_URL'), null);
});

test('sheets: posts JSON with the token server-side; only {"ok":true} counts as saved', async () => {
  const cfg = { url: EXEC, token: 't'.repeat(20) };
  const seen: { url: string; body: string }[] = [];
  const reply = (status: number, text: string) =>
    (async (url: string, init: RequestInit) => {
      seen.push({ url: String(url), body: String(init.body) });
      return new Response(text, { status });
    }) as unknown as typeof fetch;
  await postToSheet(cfg, { type: 'seminar', row: { a: 1 } }, reply(200, '{"ok":true}'));
  assert.equal(seen[0].url, EXEC);
  assert.deepEqual(JSON.parse(seen[0].body), { type: 'seminar', row: { a: 1 }, token: cfg.token });
  await assert.rejects(postToSheet(cfg, {}, reply(200, '{"ok":false,"error":"bad_token"}')), /bad_token/);
  await assert.rejects(postToSheet(cfg, {}, reply(200, '<html>Sign in</html>')), /not JSON/);
  await assert.rejects(postToSheet(cfg, {}, reply(500, '{"ok":true}')), /500/);
});
