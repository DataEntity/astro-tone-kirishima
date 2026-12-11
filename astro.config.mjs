import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

// Already installed with Astro. Resolve it from that install so the footnote
// label can change without adding a direct dependency.
const { satteri } = createRequire(
  realpathSync(fileURLToPath(new URL('./node_modules/astro/package.json', import.meta.url))),
)('@astrojs/markdown-satteri');

const basePath = process.env.BASE_PATH ?? '/';

const redirectsFile = fileURLToPath(new URL('./scripts/generated-tone-redirects.json', import.meta.url));
const toneRedirects = JSON.parse(readFileSync(redirectsFile, 'utf8'));

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://blog.kirishima.dev',
  base: basePath,
  output: 'static',
  trailingSlash: 'always',
  redirects: {
    '/blog': '/writing/',
    ...toneRedirects,
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: satteri({
      features: { gfm: { footnotes: { label: '注' } } },
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
