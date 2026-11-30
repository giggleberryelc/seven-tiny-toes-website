# Seven Tiny Toes Childcare — Website & Interest List

A standalone, responsive static website for **Seven Tiny Toes Childcare**, Prince George, BC. This is not a copy of Giggleberry's text or branding. Hosting remains free on GitHub Pages; the only recurring domain expense is the registered `seventinytoes.ca`.

## Contents

- `index.html` — website content and interest form
- `styles.css` — layout, typography, pastel design, and overlapping slideshow images
- `script.js` — responsive navigation, slideshow, interest form submission
- `assets/seven-tiny-toes-logo.webp` — logo provided by Seven Tiny Toes
- `assets/learning-1.webp` to `learning-4.webp` — AI-generated illustrative slideshow pictures, **not real photos of the facility, staff, or enrolled children**
- `Code.gs` — private Google Apps Script backend (not to be published to GitHub)
- `CNAME` — intended website domain `www.seventinytoes.ca`

## Step 1 — Google Sheet

Open the Seven Tiny Toes spreadsheet:
https://docs.google.com/spreadsheets/d/1o6k9ir6zmoPfnNfzqPtPdTMgPaRjDufhCjBfhVVuAhg/edit

In row 1, use these **eight exact headings in this exact order**, preserving the supplied spelling of the last heading:

1. Name
2. Child
3. DOB
4. Age
5. Email
6. Phone Number
7. Expected Start Date
8. Intrested in After School Care

Leave the Age cells blank. The script adds a per-row formula automatically, showing blank age for future DOB and updating once born.

**Keep the spreadsheet private** (Restricted sharing). The account deploying Apps Script must have EDIT access to the sheet. View-only sharing for public users is fine; you do not need to make it public.

## Step 2 — Set up Apps Script

1. Open the spreadsheet and select **Extensions → Apps Script**.
2. Replace the default Apps Script with the contents of `Code.gs` from this package.
3. Confirm `CONFIG.SPREADSHEET_ID` matches the provided sheet and `CONFIG.NOTIFY_EMAIL` is `seventinytoes@gmail.com`.
4. If headings are on a tab other than the FIRST tab, change `CONFIG.SHEET_NAME` to its exact visible name. Otherwise leave it `''`.
5. Save. Select `testSpreadsheetConnection` from the function dropdown and click **Run**. Authorize Google access when prompted. Read the Execution log — **Header match** must be `true`.
6. Go to **Deploy → New deployment → Web app**. Set **Execute as: Me**; **Who has access: Anyone**. Deploy and authorize.
7. Copy the new Web App URL ending in `/exec`.
8. In `script.js` line near the top, replace `const INTEREST_ENDPOINT = '';` with `const INTEREST_ENDPOINT = 'https://script.google.com/macros/s/YOUR-NEW-SEVEN-TINY-TOES-ID/exec';`.
9. Upload the updated `script.js` with the website files.

**Important:** Do not use Giggleberry's separate Apps Script URL. Changes to `Code.gs` require **Deploy → Manage deployments → Edit → New version → Deploy**. The URL normally stays the same when an existing deployment is updated.

### Important form confirmation limitation

Apps Script's browser CORS restrictions require this free static form to use `fetch(..., { mode: 'no-cors' })`. The browser **cannot confirm the database insertion or email delivery**. The website deliberately says "sent for processing" rather than asserting it was saved. Test one genuine controlled submission, open **Apps Script → Executions**, verify it shows as processed, confirm an eight-column row appears, and check the email (including spam). If you need a cryptographically verifiable receipt or guaranteed acknowledgment, use a backend that exposes a readable HTTPS API and server response.

Age formula, spam honeypot, and server validation are included. The form allows future birth dates up to five years ahead. Do not enter real children's personal information until the test and privacy settings are verified.

## Step 3 — Publish on GitHub Pages within existing `giggleberryelc` organization

1. Visit https://github.com/new.
2. Set **Owner:** `giggleberryelc` (your organization), **Repository name:** `seven-tiny-toes-website` (or similar), **Public**, create it.
3. Upload `index.html`, `styles.css`, `script.js`, `CNAME`, and the entire `assets/` folder, preserving paths.
4. Do **not** upload `Code.gs` or any Google Sheet data to the public repository.
5. In repository **Settings → Pages**, select **Deploy from a branch**, **main**, **/(root)**, then Save.
6. Before domain linking, GitHub Pages project URL would be `https://giggleberryelc.github.io/seven-tiny-toes-website/`.

## Step 4 — Connect your purchased `seventinytoes.ca` (Porkbun DNS)

In Porkbun domain DNS management, create:

| Type | Host | Value |
|---|---|---|
| CNAME | www | giggleberryelc.github.io |
| A | blank or @ | 185.199.108.153 |
| A | blank or @ | 185.199.109.153 |
| A | blank or @ | 185.199.110.153 |
| A | blank or @ | 185.199.111.153 |

Porkbun commonly represents the apex host with a blank field. Remove *conflicting default parking records* for @ and www but do not delete email records (MX/TXT etc.). Confirm target owner matches your actual GitHub organization username; update the CNAME if different.

In the **Seven Tiny Toes repo** (not Giggleberry's repo), go to **Settings → Pages → Custom domain**, enter `www.seventinytoes.ca` and Save. This package also includes a `CNAME` file for the same domain. Enable **Enforce HTTPS** once the certificate is ready. It can take time for DNS changes/certificate issuance.

**Expected:** `https://www.seventinytoes.ca` is the primary website; `https://seventinytoes.ca` redirects there once GitHub's apex records and custom domain work.

If the `www` address already has forwarding configured at Porkbun, disable conflicting forwarding before setting its DNS CNAME. Do not apply this domain to the Giggleberry repository.

## Editing / replacing illustrative images later

Replace images in `assets/` using the same filenames (or update the `src` in `index.html`). Keep photos appropriately licensed and have consent for any identifiable child portraits. Remove or update the illustrative-photo disclaimer once genuine centre photography is used.

## Notes

- Website address, phone, and Facebook link reflect the provided details. Street number is intentionally omitted because only Wheeler Road was provided.
- No hours of operation or licensing status were asserted without confirmation.
- After-school care is a Yes/No choice in the interest form and is NOT a transportation service: no school pick-up or drop-off.
- For currently available spaces, visitors are directed to contact the centre directly.
- If you modify form fields later, update both `index.html` and `Code.gs`.
