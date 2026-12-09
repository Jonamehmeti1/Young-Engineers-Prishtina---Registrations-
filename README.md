# Young Engineers Prishtina — website and registrations

A new standalone Next.js website based on the technologies and registration architecture of the supplied Kampi Vjeshtor project. The original camp repository and live website are untouched.

## 1. Run locally

Install Node.js 22 LTS or another compatible supported version (Next.js 16 requires Node 20.9+). Open this folder in VS Code, then run:

```bash
npm ci
npm run dev
```

Open http://localhost:3000. The website can be previewed without Google credentials; the form will return an unavailable error rather than falsely confirm a registration until configured.

## 2. Configure a NEW Google Sheet

1. Create a new spreadsheet, with a tab called `Registrations`. Do not use the old camp tab: the new schema adds a Program column.
2. Paste the following tab-separated header into cell A1:

```text
Submitted at	Parent name	Phone	Child name	Age	Program	Schedule	School	Contacted	Confirmed	Paid
```

3. Enable Google Sheets API in Google Cloud, create/use a service account, and share the new spreadsheet with the service-account email as Editor. Keep the spreadsheet private; only authorized staff should have access.
4. Copy `.env.example` to `.env.local` (PowerShell: `Copy-Item .env.example .env.local`; macOS/Linux: `cp .env.example .env.local`). Set `GOOGLE_SHEET_ID` (the part of the spreadsheet URL between `/d/` and `/edit`), `GOOGLE_SHEET_TAB` and `GOOGLE_APPLICATION_CREDENTIALS` (absolute path to the private JSON key, preferably outside the repository). The existing camp service account may be reused if the new spreadsheet is shared with it. No credentials are included here.
5. Run `npm run check:sheets` to verify access without reading or writing registration rows. Restart the dev server after changing environment variables.

Hosting: provide the complete JSON key in the server-only `GOOGLE_SERVICE_ACCOUNT_JSON` secret instead of a local file path. Configure `REGISTRATION_ORIGIN` if required behind a reverse proxy. Never expose credentials with `NEXT_PUBLIC_`, commit them, or put them in the client.

The flow is `RegistrationForm.tsx` → `POST /api/registrations` → shared server-side validation → GoogleAuth → Google Sheets append with `RAW` values. Coding track is saved within the Program column. The three staff status columns are blank, as in the camp project. Confirmation appears only after a successful append. An uncertain network timeout can still leave a saved row; verify before resubmission. The form checks a honeypot, origin, payload size and valid fields; use hosting-level rate limits and monitoring before public deployment. No child information is logged by the application.

## 3. Customize

- `styles/palette.css`: existing Young Engineers logo color family (blue/red/yellow/green); values are approximations from the supplied logo, not the exact live-site stylesheet.
- `styles/site.css`: modern responsive layout, components and typography.
- `content/programs.ts`: all seven programs listed on the existing programs page, plus Coding; coding tracks are proposed and need approval. Some card illustrations are reused camp images, not verified photographs of each specific program. Age eligibility is guidance, not a hard exclusion.
- `content/site.ts`: contacts, activities and FAQ.
- `content/registration.ts`: age and schedule options. Schedules are preference categories, not the old camp's confirmed time slots. Change them to actual class times if required. The school list is retained from the camp; an option for preschool children is added.
- `public/images`: supplied camp logo, photo and illustrations; confirm permission to publish and replace illustrative program photos with approved assets as needed.
- `app/page.tsx`: draft Albanian content, including a basic registration privacy notice. Review privacy notice, retention policy, consent wording and access controls with the organization before collecting children's data. This is not a full privacy policy.

Source for existing program names, ages, known session durations and contact details: https://prishtina.youngengineers.org/ and https://prishtina.youngengineers.org/enrichment-programs/.

## 4. Verification and production

```bash
npm run typecheck
npm run build
npx playwright install chromium
# in another terminal keep npm run dev running
npm run check:browser
npm run check:sheets
```

The browser check mocks the registration API and never writes to Google Sheets. Test an authorized synthetic submission separately against a test spreadsheet, then remove the test row. No live integration or deployment is included. Before launch, confirm coding offerings, timings, images, contact details, privacy and rate limiting. Deploy to a Next.js-compatible Node host, not static-only hosting, because the registration endpoint is server-side.

### Verification performed for this delivery

TypeScript syntax transpilation, strict compilation of the independent registration validation modules, 12 registration validation assertions, JavaScript script syntax checks and CSS parser checks passed. Full dependency installation was unavailable in the build environment, so the complete Next.js build and browser test have not been executed. Google credentials were not provided, and no sheet was accessed or modified.
