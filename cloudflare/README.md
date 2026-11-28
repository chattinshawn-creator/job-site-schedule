# Project Coordinator Dashboard on Cloudflare

This is the Cloudflare version of the dashboard. It runs as the Worker named
`job-site-schedule` at https://schedule.afsbuilds.app (set in `wrangler.jsonc`).

- `public/index.html` is the page.
- `worker.js` sends `/api/*` requests to `api.js` and serves the page for everything else.
- `api.js` is the server: data, passcode, file uploads.
- `../wrangler.jsonc` (at the top of the repo) holds the Worker settings and storage connections.

## Storage (already listed in wrangler.jsonc)

| Type | Name in code | Cloudflare resource |
|---|---|---|
| D1 database | `DB` | `job-site-schedule` (d84b7553-cd25-44a6-9f0e-87931ed95433) |
| R2 bucket | `FILES` | `job-site-schedule-files` |

The database tables are created automatically the first time the site is used.

## Deploying from GitHub

Workers & Pages > job-site-schedule > Settings > Builds > Connect:

- Repository: `chattinshawn-creator/job-site-schedule`
- Production branch: `main`
- Build command: (leave empty)
- Deploy command: `npx wrangler deploy`
- Root directory: `/` (the top of the repo)

Every push to `main` then deploys automatically.

## Team passcode (needed before anyone can unlock editing)

Workers & Pages > job-site-schedule > Settings > Variables and Secrets > Add:
type **Secret**, name `TEAM_PASSCODE`, value = the passcode.

Until it is set, everyone can view the dashboard and add notes, files, materials,
class and tour details, architect questions and media, but nobody can unlock full editing.

## Changing the passcode

Edit `TEAM_PASSCODE` in the same place. Devices that are already unlocked stay
unlocked. To lock everyone out, run this in the D1 console for `job-site-schedule`:
`DELETE FROM editors;`

## Moving data from the old (Firebase) version

1. On the old site, unlock editing, open Projects, click "Download full backup (.json)".
2. On the new site, unlock editing, open Projects > Import, and pick that file.
Items already there are skipped, so it is safe to run twice.
