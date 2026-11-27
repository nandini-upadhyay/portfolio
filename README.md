# Nandini Upadhyay — Portfolio

Personal portfolio of **Nandini Upadhyay**, HR Operations Specialist.
Built with **Astro + Tailwind CSS v4** for performance, SEO, and maintainability,
with an optional **Cloudflare Worker** backend (analytics, admin dashboard,
resume upload, contact-form emails).

## Tech stack

- **[Astro](https://astro.build)** — static site generation, near-zero client JS
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **astro-icon** + Lucide — SVG icons inlined at build (no runtime icon JS)
- **@astrojs/sitemap** — auto-generated sitemap
- Astro `<Image>` — build-time image optimization
- **Cloudflare Worker** (`worker/`) — D1 + KV backend (optional)

## Project structure

```
public/            # favicons, manifest, resume.pdf (served as-is)
src/
  assets/projects/ # initiative images (optimized at build; optional)
  components/       # Navbar, Hero, About, Skills, Experience, Projects, ...
  data/site.ts     # ALL content (edit here to update the site)
  layouts/          # Layout.astro (SEO, theme, meta)
  pages/index.astro
astro.config.mjs   # site + base path config
worker/            # Cloudflare Worker backend (see worker/README.md)
```

**To update content** (experience, initiatives, expertise, metrics, etc.), edit
`src/data/site.ts` — components read from it.

## Commands

| Command           | Action                                   |
| ----------------- | ---------------------------------------- |
| `npm install`     | Install dependencies                     |
| `npm run dev`     | Start dev server at `localhost:4321`     |
| `npm run build`   | Build production site to `./dist/`       |
| `npm run preview` | Preview the production build locally     |
| `npx astro check` | Type-check `.astro` files                |

## First-time setup

See **[SETUP.md](./SETUP.md)** for the full checklist (GitHub repo, base path,
Cloudflare Worker, secrets, images). Start there before the first deploy.

## Deployment

Deploys to **GitHub Pages** via `.github/workflows/deploy.yml` on every push to
`main`. The base path is set in `astro.config.mjs` and **must match the repo name**.

> One-time: in the repo, **Settings → Pages → Build and deployment** → set
> **Source** to **GitHub Actions** (or the gh-pages branch, per the workflow).
