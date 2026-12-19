/**
 * Beyond ChatGPT seminar request pipeline (Website Rebuild Handoff v1, 2026-12-19, §5.2). INACTIVE by default.
 *
 * Accepts a request only when the Google Sheet is connected (SEMINAR_SHEET_URL + SHEET_SHARED_TOKEN set in Netlify;
 * see docs/GOOGLE_SETUP.md). No GoHighLevel (Allan, 2026-12-19).
 *
 * Flow: honeypot → validate → rate limit (5 per IP per hour) → one row to the "Seminar Requests" sheet via Apps
 * Script, which also emails admin@promdipreneur.com → { ok: true } ONLY when the script confirmed the row.
 * The team replies by email to confirm fit, date and format (no calendar on this form).
 */

export const SEMINAR_TAG = 'beyond-chatgpt-request';
export const ORG_TYPES = ['Cooperative', 'Manufacturing', 'Distribution', 'Multi-site services', 'Other'] as const;
export const EMPLOYEE_RANGES = ['Under 50', '50–199', '200–499', '500+'] as const;
export const FORMATS = ['On-site', 'Online'] as const;
/** Bump when the consent wording on the form changes (stored with every row). */
export const CONSENT_VERSION = 'seminar-form-v1';
export const CONSENT_TEXT =
  'I agree to PromdiPreneur contacting me about this request, as described in the Privacy Policy.';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// PH mobile (09xx / +639xx) or any international number with 8–15 digits.
const PHONE_RE = /^\+?[\d\s()-]{8,20}$/;
const clean = (v: unknown, max: number) =>
  typeof v === 'string'
    ? v
        // eslint-disable-next-line no-control-regex -- deliberately stripping control characters from user input
        .replace(/[\u0000-\u001F\u007F]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, max)
    : '';
const oneOf = (v: string, list: readonly string[]) => (list.includes(v) ? v : '');

export type SeminarField = 'fullName' | 'jobTitle' | 'organization' | 'orgType' | 'email' | 'mobile' | 'consent';
export type SeminarErrors = Partial<Record<SeminarField, string>>;
export type SeminarRequest = {
  fullName: string;
  jobTitle: string;
  organization: string;
  orgType: string;
  sites: string;
  employees: string;
  email: string;
  mobile: string;
  format: string;
  month: string;
  attendees: string;
  goal: string;
};

export function validateSeminar(
  raw: unknown
): { ok: true; value: SeminarRequest } | { ok: false; errors: SeminarErrors } {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const v: SeminarRequest = {
    fullName: clean(r.fullName, 100),
    jobTitle: clean(r.jobTitle, 100),
    organization: clean(r.organization, 150),
    orgType: oneOf(clean(r.orgType, 40), ORG_TYPES),
    sites: clean(r.sites, 10).replace(/[^\d]/g, ''),
    employees: oneOf(clean(r.employees, 20), EMPLOYEE_RANGES),
    email: clean(r.email, 254).toLowerCase(),
    mobile: clean(r.mobile, 20),
    format: oneOf(clean(r.format, 20), FORMATS),
    month: clean(r.month, 7).match(/^\d{4}-\d{2}$/)?.[0] ?? '',
    attendees: clean(r.attendees, 5).replace(/[^\d]/g, ''),
    goal: clean(r.goal, 1000),
  };
  const e: SeminarErrors = {};
  if (!v.fullName) e.fullName = 'Please enter your full name.';
  if (!v.jobTitle) e.jobTitle = 'Please enter your job title.';
  if (!v.organization) e.organization = 'Please enter your organization’s name.';
  if (!v.orgType) e.orgType = 'Please choose your organization type.';
  if (!v.email || !EMAIL_RE.test(v.email)) e.email = 'Please enter a valid work email.';
  if (!v.mobile || !PHONE_RE.test(v.mobile) || v.mobile.replace(/\D/g, '').length < 8)
    e.mobile = 'Please enter a mobile number we can call.';
  if (r.consent !== true) e.consent = 'Please tick the box so we can contact you about this request.';
  return Object.keys(e).length ? { ok: false, errors: e } : { ok: true, value: v };
}

export function buildNote(v: SeminarRequest, now: string, landingPage = ''): string {
  const line = (k: string, val: string) => `${k}: ${val || 'Not given'}`;
  return [
    'Beyond ChatGPT seminar request (promdipreneur.com)',
    line('Name', v.fullName),
    line('Job title', v.jobTitle),
    line('Organization', v.organization),
    line('Organization type', v.orgType),
    line('Branches or sites', v.sites),
    line('Employees', v.employees),
    line('Mobile', v.mobile),
    line('Preferred format', v.format),
    line('Preferred month', v.month),
    line('Expected attendees', v.attendees),
    line('What leaders should learn', v.goal),
    line('Landing page', landingPage),
    `Consent: ${CONSENT_VERSION} | "${CONSENT_TEXT}" | ${now}`,
  ].join('\n');
}

/** One sheet row. Keys match the header row the Apps Script creates (apps-script/seminar-requests.gs). */
export type SeminarRow = SeminarRequest & {
  form: typeof SEMINAR_TAG;
  submittedAt: string;
  landingPage: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  referrer: string;
  consent: string;
  note: string;
};

export type SeminarDeps = {
  active: boolean;
  save: ((row: SeminarRow) => Promise<void>) | null;
  rateLimit: { hit(key: string): Promise<number> };
  hashIp(ip: string): Promise<string>;
  now?: () => Date;
};
export type SeminarResult = {
  status: number;
  body: { ok: true } | { ok: false; error: string; fields?: SeminarErrors };
};

export async function handleSeminarRequest(raw: unknown, ip: string, deps: SeminarDeps): Promise<SeminarResult> {
  if (!deps.active || !deps.save) return { status: 503, body: { ok: false, error: 'inactive' } };
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  // Honeypot filled: a bot. Answer like success so it doesn't retry; nothing is saved.
  if (typeof r.pp_extra_info === 'string' && r.pp_extra_info.trim()) return { status: 200, body: { ok: true } };
  const v = validateSeminar(raw);
  if (!v.ok) return { status: 400, body: { ok: false, error: 'validation', fields: v.errors } };
  if ((await deps.rateLimit.hit(await deps.hashIp(ip || 'unknown'))) > 5)
    return { status: 429, body: { ok: false, error: 'rate_limited' } };
  const now = (deps.now ?? (() => new Date()))().toISOString();
  const src = (r.source && typeof r.source === 'object' ? r.source : {}) as Record<string, unknown>;
  const landingPage = clean(src.landingPage, 300);
  try {
    await deps.save({
      form: SEMINAR_TAG,
      submittedAt: now,
      ...v.value,
      landingPage,
      utmSource: clean(src.utm_source, 150),
      utmMedium: clean(src.utm_medium, 150),
      utmCampaign: clean(src.utm_campaign, 150),
      utmContent: clean(src.utm_content, 150),
      referrer: clean(src.referrer, 300),
      consent: `${CONSENT_VERSION} | ${now}`,
      note: buildNote(v.value, now, landingPage),
    });
  } catch (err) {
    // The sheet did not confirm: never report success (the visitor sees "not sent" + email/Messenger fallback).
    // Logged without personal data: only the script's status and error text.
    console.error(`[seminar] save failed: ${String(err instanceof Error ? err.message : err).slice(0, 200)}`);
    return { status: 502, body: { ok: false, error: 'save_failed' } };
  }
  return { status: 200, body: { ok: true } };
}
