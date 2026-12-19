/**
 * PromdiPreneur Business & AI Solutions — Beyond ChatGPT seminar requests → Google Sheet + email alert.
 * Setup: docs/GOOGLE_SETUP.md. Paste this whole file into Extensions → Apps Script of the "Website Requests" sheet.
 *
 * Script properties (Project Settings → Script properties):
 *   SHARED_TOKEN  the same long random string saved in Netlify as SHEET_SHARED_TOKEN (required)
 *   ALERT_TO      who gets the alert email (optional; default admin@promdipreneur.com)
 *
 * The website's server (never the browser) POSTs {type, row, token}. This script checks the token, appends one row,
 * emails the alert and replies {"ok":true}. Anything else replies {"ok":false,...} so the website never shows a
 * false "thank you".
 */

var SHEET_NAME = 'Seminar Requests';
var COLUMNS = [
  ['submittedAt', 'Submitted (UTC)'],
  ['fullName', 'Full name'],
  ['jobTitle', 'Job title'],
  ['organization', 'Organization'],
  ['orgType', 'Organization type'],
  ['sites', 'Branches or sites'],
  ['employees', 'Employees'],
  ['email', 'Work email'],
  ['mobile', 'Mobile'],
  ['format', 'Preferred format'],
  ['month', 'Preferred month'],
  ['attendees', 'Expected attendees'],
  ['goal', 'What leaders should learn'],
  ['landingPage', 'Landing page'],
  ['utmSource', 'UTM source'],
  ['utmMedium', 'UTM medium'],
  ['utmCampaign', 'UTM campaign'],
  ['utmContent', 'UTM content'],
  ['referrer', 'Referrer'],
  ['consent', 'Consent record'],
];
var TEAM_COLUMNS = ['Status', 'Owner', 'Next step', 'Notes'];

function doPost(e) {
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var props = PropertiesService.getScriptProperties();
    var token = props.getProperty('SHARED_TOKEN');
    if (!token || body.token !== token) return reply_({ ok: false, error: 'bad_token' });
    if (body.type !== 'seminar' || !body.row || typeof body.row !== 'object') {
      return reply_({ ok: false, error: 'bad_request' });
    }
    var row = body.row;

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = sheet_();
      sheet.appendRow(
        COLUMNS.map(function (c) {
          return safe_(row[c[0]]);
        }).concat(['New', '', '', ''])
      );
    } finally {
      lock.releaseLock();
    }

    // The row is saved; a failed alert must not turn that into an error for the visitor.
    try {
      alert_(row, props.getProperty('ALERT_TO') || 'admin@promdipreneur.com');
    } catch (mailErr) {
      console.error('Alert email failed: ' + mailErr);
    }
    // Acknowledgement to the person who asked (Allan, 2026-12-19). Same rule: a failed email never fails the request.
    try {
      ack_(row);
    } catch (ackErr) {
      console.error('Acknowledgement email failed: ' + ackErr);
    }
    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: 'server_error' });
  }
}

/** A browser visit to the /exec URL shows this, so you can see the deployment is alive. Saves nothing. */
function doGet() {
  return reply_({ ok: true, service: 'promdipreneur-seminar-requests' });
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    var headers = COLUMNS.map(function (c) {
      return c[1];
    }).concat(TEAM_COLUMNS);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}

function alert_(row, to) {
  var subject = 'New Beyond ChatGPT request: ' + clip_(row.organization, 80) + ' (' + clip_(row.orgType, 30) + ')';
  var text =
    (row.note || '') +
    '\n\nReply within one business day to confirm fit, date and format.\n' +
    'Sheet: ' +
    SpreadsheetApp.getActiveSpreadsheet().getUrl();
  MailApp.sendEmail({
    to: to,
    subject: subject,
    body: text,
    replyTo: String(row.email || to),
    name: 'PromdiPreneur website',
  });
}

function ack_(row) {
  var to = String(row.email || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return;
  var first =
    clip_(
      String(row.fullName || '')
        .trim()
        .split(/\s+/)[0],
      40
    ) || 'there';
  var org = clip_(row.organization, 80);
  var body =
    'Hi ' +
    first +
    ',\n\n' +
    'Thank you for requesting a Beyond ChatGPT seminar' +
    (org ? ' for ' + org : '') +
    '. ' +
    'We\u2019ll confirm the date and format within one business day.\n\n' +
    'If you need to reach us sooner, reply to this email or message us at m.me/Promdipreneur.\n\n' +
    'Allan Asuncion\n' +
    'PromdiPreneur Business & AI Solutions\n' +
    'promdipreneur.com';
  MailApp.sendEmail({
    to: to,
    subject: 'We received your Beyond ChatGPT request',
    body: body,
    replyTo: 'admin@promdipreneur.com',
    name: 'Allan | PromdiPreneur',
  });
}

/** Stops spreadsheet formulas sneaking in through form answers (=, +, -, @ at the start of a cell). */
function safe_(v) {
  var s = v === undefined || v === null ? '' : String(v).slice(0, 2000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function clip_(v, n) {
  return String(v || '').slice(0, n);
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor (▶ Run → setupTest) to create the tab and approve permissions. Adds one TEST row. */
function setupTest() {
  sheet_().appendRow(
    COLUMNS.map(function (c) {
      return c[0] === 'fullName' ? 'TEST — delete me' : c[0] === 'submittedAt' ? new Date().toISOString() : '';
    }).concat(['Test', '', '', ''])
  );
}

/**
 * Run once (▶ Run → makeToken). Creates a long random SHARED_TOKEN, saves it in Script properties and prints it in
 * the Execution log. Copy it into Netlify as SHEET_SHARED_TOKEN. Running it again replaces the token (then update
 * Netlify too).
 */
function makeToken() {
  var token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('SHARED_TOKEN', token);
  console.log('SHARED_TOKEN saved. Copy this into Netlify as SHEET_SHARED_TOKEN:\n' + token);
}
