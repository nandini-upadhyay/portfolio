# Setup & Handoff Checklist

This portfolio works as a **static site on GitHub Pages**, with an **optional
Cloudflare Worker backend** (analytics, admin dashboard, resume re-upload, and
contact-form email). Do the ⭐ steps for a basic live site; do the rest to turn
on the backend.

The repo ships with clearly-marked `CHANGE-ME` / `TODO` placeholders. Search the
project for `CHANGE-ME` to find every spot that needs a real value.

---

## ⭐ 1. Pick the GitHub repo name (affects the base path)

The site is a GitHub **project** site, served from `https://<user>.github.io/<repo>/`.
The Astro `base` **must equal the repo name** or images/CSS 404 after deploy.

Set these to your real `<github-username>` and `<repo-name>`:

| File | Field | Current placeholder |
| --- | --- | --- |
| `astro.config.mjs` | `site` | `https://CHANGE-ME.github.io` |
| `astro.config.mjs` | `base` | `/nandini-portfolio` |
| `public/site.webmanifest` | icon `src` paths + `start_url` | `/nandini-portfolio/...` |
| `src/data/site.ts` | `url` | `https://CHANGE-ME.github.io/nandini-portfolio` |

If the repo is literally named `nandini-portfolio`, only `site` and the manifest
host need changing.

## ⭐ 2. Install & run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build → ./dist
```

## ⭐ 3. Push to GitHub & enable Pages

```bash
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

The included workflow (`.github/workflows/deploy.yml`) builds and publishes to the
`gh-pages` branch on every push to `main`. In the repo: **Settings → Pages** →
set **Source** to the `gh-pages` branch (or GitHub Actions).

## ⭐ 4. Replace the resume & favicons

- `public/resume.pdf` - currently Nandini's resume (already copied in). Replace to update.
- Favicons in `public/` (`favicon*.png`, `apple-touch-icon.png`, `android-chrome-*.png`)
  are still the template's. Regenerate at e.g. <https://realfavicongenerator.net> if desired.

## 5. (Optional) Swap the initiative images

`src/assets/projects/` is empty, so each initiative shows a branded gradient +
icon placeholder (this is intentional and looks clean). To use real images, drop
PNGs in that folder named to match each `image` key in `src/data/site.ts`
(`i9-compliance.png`, `global-onboarding.png`, `hr-analytics.png`,
`hr-automation.png`, `employee-records.png`).

---

## Cloudflare Worker backend (optional)

The site runs fully without this - the resume falls back to `public/resume.pdf`
and analytics/contact beacons are skipped while `workerUrl` contains `CHANGE-ME`.
To enable it (needs a free Cloudflare account):

### 6. Provision Nandini's OWN resources

> ⚠️ `worker/wrangler.toml` ships with **blank** `database_id` and KV `id` on
> purpose. Never reuse someone else's - it would mix data. Create fresh ones:

```bash
cd worker
npm install
npx wrangler login
npx wrangler d1 create nandini_analytics      # paste returned id → wrangler.toml [[d1_databases]].database_id
npx wrangler kv namespace create SESSIONS     # paste returned id → wrangler.toml [[kv_namespaces]].id
```

Also set in `worker/wrangler.toml`:
- `ALLOWED_ORIGIN` → `https://<username>.github.io`
- `RESUME_FILENAME` → desired download name (currently `Nandini_HR_Resume.pdf`)

### 7. Set secrets (never committed)

```bash
node scripts/hash-password.mjs             # generates ADMIN_PASSWORD_HASH
npx wrangler secret put ADMIN_USERNAME
npx wrangler secret put ADMIN_PASSWORD_HASH
npx wrangler secret put SESSION_SECRET      # any long random string
npx wrangler secret put FORMSUBMIT_CODE     # optional: FormSubmit email/hash for lead emails
```

### 8. Initialize the DB schema & deploy

Follow `worker/README.md` for the D1 schema (table creation) and seeding the
resume, then:

```bash
npx wrangler deploy
```

### 9. Point the site at the Worker

In `src/data/site.ts`, set `workerUrl` to the deployed URL (e.g.
`https://nandini-portfolio.<subdomain>.workers.dev`), commit, and push. Verify:

```bash
curl -sI https://<worker-url>/health        # → 200
```

---

## Content - where to edit

Everything visible is in **`src/data/site.ts`**: identity, metrics, expertise,
experience, initiatives, services, education, certifications. Section labels that
are hardcoded live in the matching `src/components/*.astro` file.

Placeholders worth reviewing: `languages` in `site.ts` is assumed `['English',
'Hindi']`; company links for a few past employers are `'#'` (add real URLs if
wanted).
