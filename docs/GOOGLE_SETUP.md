# Google setup: check-up booking + Beyond ChatGPT form

GoHighLevel was removed from the website on 2026-12-19 (Allan). Two things replace it:

| Website piece                              | Before             | Now                                                      |
| ------------------------------------------ | ------------------ | -------------------------------------------------------- |
| Free 30-min check-up booking (/diagnostic) | GHL calendar       | Google Calendar appointment schedule                     |
| Beyond ChatGPT request form                | GHL contact + tags | Google Sheet row via Apps Script + email alert to admin@ |
| Contact form (legacy /contact)             | Email + GHL sync   | Email only (Resend)                                      |
| Free guide form (legacy, inactive)         | GHL workflow       | Parked: always "not open yet"                            |

Both new pieces stay **off** until you finish the steps below. Off means: /diagnostic shows the email request form,
and the seminar form says "not sent" with the email and Messenger options. Nothing fake is shown.

Total time: about 25 minutes. You need the Google account that owns admin@promdipreneur.com.

---

## Part A. Booking page (10 minutes)

1. Open Google Calendar on a computer.
2. Click **Create → Appointment schedule**.
3. Fill in:
   - Title: **Free 30-min Business Check-up**
   - Duration: **30 minutes**
   - Availability: **Monday to Friday, 1:30 PM – 3:30 PM**, time zone **(GMT+08:00) Philippine Time**
   - Buffer time: 15 minutes (optional)
   - Maximum bookings per day: 3 (optional)
   - Booking form: name, email (default). Add a question: **Organization and your role**
   - Location: **Google Meet video conferencing**
   - Description: "A free 30-minute talk about where your organization gets stuck. You leave with one recommended
     first step. No sales pitch."
4. Click **Save**.
5. Click the schedule on your calendar → **Share** → **Booking page** → **Copy link**.
6. Send that link to Claude. Claude pastes it into `src/data/brand.ts` (`DESTINATIONS.discoveryBooking.url`) and
   turns on `FEATURES.bookingLive`. The page then shows the calendar, with an "Open it in a new tab" fallback.

The website already allows Google Calendar inside its security settings (`frame-src https://calendar.google.com`).

## Part B. Seminar form → Google Sheet (15 minutes)

### B1. Make the sheet

Done on 2026-12-19: **PromdiPreneur – Seminar Requests (website)** is in Drive folder 1ySgLHuDJGs9vSJHy7fdtFHBCu3JOWeJK,
with the **Seminar Requests** tab, all headers and a Status dropdown. A copy of the script and a short guide
(**Seminar form – 10-minute setup**) sit next to it. Keep the sheet private.

### B2. Add the script

1. In the sheet: **Extensions → Apps Script**.
2. Delete everything in `Code.gs`. Paste the whole file `apps-script/seminar-requests.gs` from the repo.
3. Click **Save** (disk icon). Name the project **Website Requests**.
4. In the function menu at the top, choose **makeToken** → click **Run**.
   - Google asks for permission the first time. Click **Review permissions → your account → Advanced → Go to
     Website Requests → Allow**. This is your own script asking to use your own sheet and email.
   - The Execution log shows a long token. **Copy it.** (It is also saved in Project Settings → Script properties.)
5. Choose **setupTest** → **Run**. A tab called **Seminar Requests** appears with headers and one TEST row. Delete the
   TEST row.

### B3. Publish it as a web app

1. Click **Deploy → New deployment**.
2. Gear icon → **Web app**.
3. Description: `v1`. Execute as: **Me**. Who has access: **Anyone**.
   - "Anyone" only lets the website's server reach the script. The script refuses every request that does not carry
     your token, and the sheet itself stays private.
4. Click **Deploy** → copy the **Web app URL**. It ends in `/exec`.

### B4. Add two settings in Netlify

Netlify → project **promdipreneur-ph** → **Site configuration → Environment variables → Add a variable**:

| Key                        | Value                                                 | Scopes    |
| -------------------------- | ----------------------------------------------------- | --------- |
| `SEMINAR_SHEET_URL`        | the Web app URL from B3 (ends in `/exec`)             | Functions |
| `SHEET_SHARED_TOKEN`       | the token from B2 step 4                              | Functions |
| `PUBLIC_SEMINAR_FORM_LIVE` | `1` (shows the online form instead of the email card) | Builds    |

Mark `SHEET_SHARED_TOKEN` as a secret. Never paste the token into chat or email.

The form switches on as soon as both are set and the site redeploys. **For the rebuild, set them only after you
approve the preview**, or set them with the "Deploy previews" context first to test on the preview.

### B5. Test

1. Open /beyond-chatgpt and send a request with your own details.
2. You should see the thank-you message, a new row in **Seminar Requests**, and an email at admin@ titled
   "New Beyond ChatGPT request: …".
3. If the form says "not sent": check both Netlify values, then Netlify → Logs → Functions → `seminar-request`.
   `bad_token` means the two tokens differ. "not JSON" usually means the deployment access is not "Anyone".

### If you edit the script later

Use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same `/exec` URL.
A brand-new deployment gives a new URL, which you would have to update in Netlify.

## Working the requests

The sheet has four team columns at the end: **Status** (New → Contacted → Scheduled → Done / Not a fit), **Owner**,
**Next step**, **Notes**. Reply within one business day, as the website promises.

## Privacy

The privacy policy (/privacy) says seminar requests are saved in a private Google Sheet and bookings are handled by
Google Calendar. Keep the sheet private and delete requests 12 months after the last conversation unless the
organization becomes a client.
