// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project site: https://<username>.github.io/<repo>/
// TODO: set `site` to https://<nandini-github-username>.github.io and `base` to
// '/<repo-name>'. The base MUST equal the repo name or deployed asset URLs break.
export default defineConfig({
  site: 'https://CHANGE-ME.github.io',
  base: '/nandini-portfolio',
  trailingSlash: 'ignore',
  integrations: [icon(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
