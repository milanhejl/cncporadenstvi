import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { mkdir, copyFile } from 'node:fs/promises';
import sharp from 'sharp';

// Only the part below the maker's mark is used in the responsive variants.
await mkdir('src/generated', { recursive: true });
await sharp('materials/gefrorene_wand-cnc-1151344_1920.jpg')
  .extract({ left: 0, top: 552, width: 1920, height: 888 })
  .png().toFile('src/generated/frezovani.png');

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
