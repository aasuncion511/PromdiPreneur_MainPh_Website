/**
 * Google Apps Script web app adapter (Allan, 2026-12-19: GoHighLevel removed from the website; forms go to a
 * Google Sheet through Apps Script). Server-side only: the browser never sees the script URL or the token.
 *
 * Env (Netlify → Site configuration → Environment variables):
 *   SEMINAR_SHEET_URL   the web app's /exec URL (https://script.google.com/macros/s/<id>/exec)
 *   SHEET_SHARED_TOKEN  a long random string, the same value saved as SHARED_TOKEN in the script's properties
 *
 * The script (apps-script/seminar-requests.gs) appends the row, emails admin@ and replies {"ok":true}.
 * postToSheet throws unless that exact reply comes back, so the visitor sees success only when the row is saved.
 */

export type SheetConfig = { url: string; token: string };

const EXEC_RE = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/;

export function sheetConfigFromEnv(env: Record<string, string | undefined>, urlKey: string): SheetConfig | null {
  const url = (env[urlKey] || '').trim();
  const token = (env.SHEET_SHARED_TOKEN || '').trim();
  if (!EXEC_RE.test(url) || token.length < 16) return null;
  return { url, token };
}

export async function postToSheet(
  cfg: SheetConfig,
  payload: Record<string, unknown>,
  fetchImpl: typeof fetch = fetch
): Promise<void> {
  // text/plain keeps Apps Script happy (it reads e.postData.contents); it 302s to googleusercontent for the reply.
  const res = await fetchImpl(cfg.url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ ...payload, token: cfg.token }),
    redirect: 'follow',
    signal: AbortSignal.timeout(10_000),
  });
  const text = await res.text();
  let reply: { ok?: unknown; error?: unknown } = {};
  try {
    reply = JSON.parse(text);
  } catch {
    throw new Error(`Apps Script ${res.status}: not JSON`);
  }
  if (!res.ok || reply.ok !== true) throw new Error(`Apps Script ${res.status}: ${String(reply.error ?? 'not ok')}`);
}
