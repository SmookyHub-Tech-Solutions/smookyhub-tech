# Smookyhub Tech Solutions

One repository and one Vercel deployment for the Smookyhub website and the Farm Pilot and Vedora public product pages. The licensed client applications and their business records are separate from this public site.

## Run locally

Use Node 22.13 or newer.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

All pages and enquiry endpoints run on the same origin:

- `/` — Smookyhub, with section navigation and the mobile sidebar.
- `/farm-pilot/` — Farm Pilot marketing page, interactive previews and enquiry form.
- `/vedora/` — Vedora marketing page, interactive previews and enquiry form.
- `/unsubscribe/` — confirmation page for private withdrawal links.
- `POST /api/enquiries` and `POST /api/unsubscribe` — shared server-only backend.

The existing studio, case study and information routes still work. Old `/projects/farm-pilot/` and `/projects/vedora/` links continue to the corresponding product pages.

```sh
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 5173 --strictPort
```

Both development and preview include the enquiry API. The build includes both product pages and their assets. No additional product processes or ports are needed.

## Enquiries and email

Without cloud settings, local development stores enquiries in the ignored `.data/enquiries.sqlite`. Each record identifies its product; repeat submissions are deduplicated per email/product. Withdrawal affects only the enquiry identified by its private token. Opening a withdrawal link does not change a preference until the visitor confirms.

Enquiries are saved before email delivery. Missing or failed email configuration is reported honestly; a failed confirmation can be retried. Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `CONTACT_EMAIL` in the root `.env` for development, using `.env.example` as a guide. Resend's default sender only mails the account owner; a verified sender is required for other visitors. Keep all credentials server-side; never use a `VITE_` prefix.

```sh
npm run leads
npm run leads -- farm-pilot
npm run leads -- vedora
```

These commands print private follow-up information locally; do not commit or publish their output.

## Vercel deployment configuration

`vercel.json` builds the static site and includes the two Node API functions. Keep the existing Vercel project connected to this repository. Before a future deployment, set these server environment variables in that project:

- `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` — a hosted libSQL database for persistent enquiry storage. Tables are initialized automatically. A local SQLite file cannot persist in a Vercel Function.
- `PUBLIC_BASE_URL=https://www.smooky.site` — the public origin used in confirmation-email withdrawal links.
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_EMAIL` — email configuration.
- `RATE_LIMIT_SALT` — a long random server-only value for hashing temporary request identifiers.

Vercel never falls back to temporary local storage: without a hosted database, enquiry endpoints return an unavailable response rather than claiming data was saved. Cloud storage and real email delivery require their credentials; no cloud resource or deployment is created by the local build.

Before accepting real enquiries, import any existing local enquiry records into the hosted database using a private SQLite/libSQL migration, retaining all columns including IDs, delivery state, withdrawal timestamps and tokens. Do not put database files in the static output or Git.

Reference: [Vercel filesystem](https://vercel.com/docs/functions/runtimes), [libSQL client](https://tursodatabase.github.io/libsql-client-ts/).

## Source layout and migration

- `src/` — Smookyhub React components, studio pages and information pages.
- `public/farm-pilot/`, `public/vedora/` — each product's HTML, JavaScript, CSS and visual assets.
- `server/` — shared enquiry rules, storage adapter and local API middleware.
- `api/` — Vercel function entry points.
- `scripts/` — static page generation, follow-up listing and local migration.
- `tests/` — enquiry, shared API, storage and migration checks.

The original standalone product folders and the previous service backup are retained under ignored `.archive/`. The original local databases are preserved there. `npm run migrate:local` imports their records into `.data/enquiries.sqlite`, preserving enquiry IDs and unsubscribe tokens; re-running an unchanged import is safe. It always targets local storage. Conflicting records abort the import instead of silently replacing an existing preference.

## Credits

Farm Pilot was developed for Siddiqa Farms through a 50–50 partnership between Smookyhub Tech Solutions and Thriving Tech Solutions. Vedora was created by Smookyhub Tech Solutions and licensed to Jay Group, including Jay Shawarma and Jay Scoops. Product previews use illustrative data and do not access client production systems.
