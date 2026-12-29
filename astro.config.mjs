import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { mkdir, copyFile } from 'node:fs/promises';

await mkdir('public/licenses', { recursive: true });
for (const name of ['@fontsource-variable/ibm-plex-sans', 'htmx.org', 'htmx-ext-preload']) {
  await copyFile(`node_modules/${name}/LICENSE`, `public/licenses/${name.split('/').pop()}.txt`);
}

export default defineConfig({
  site: 'https://cncporadenstvi.cz',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0, minify: true, cssMinify: true } },
  integrations: [sitemap({ filter: url => !url.endsWith('/404/') })],
});
