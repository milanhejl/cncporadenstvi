import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';

const origin = 'https://cncporadenstvi.cz';
const read = path => readFileSync(new URL('../dist/' + path, import.meta.url), 'utf8');
const pages = ['/', '/optimalizace-vyroby/', '/programovani-cnc/', '/skoleni-obsluhy-cnc/', '/stroje-a-technologie/', '/kontakt/'];
const sections = new Map(pages.map(path => [path, read(path.slice(1) + 'index.html')]));

test('Unique Czech metadata and six canonical URLs in the sitemap', () => {
  const titles = new Set();
  const descriptions = new Set();
  const sitemap = read('sitemap-0.xml');
  assert.equal(sitemap.match(/<loc>/g).length, sections.size);
  for (const [path, html] of sections) {
    assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`));
    assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
    assert.match(html, /<html lang="cs">/);
    assert.equal(html.match(/<h1(?: |>|\n)/g).length, 1);
    titles.add(html.match(/<title>([^<]+)<\/title>/)[1]);
    descriptions.add(html.match(/name="description" content="([^"]+)"/)[1]);
    const graph = JSON.parse(html.match(/application\/ld\+json">([^<]+)</)[1])['@graph'];
    assert.equal(graph[0].identifier, '64474534');
    if (path !== '/') assert.ok(graph.some(x => x['@type'] === 'BreadcrumbList'));
    if (pages.slice(1,4).includes(path)) assert.ok(graph.some(x => x['@type'] === 'Service'));
  }
  assert.equal(titles.size, pages.length);
  assert.equal(descriptions.size, pages.length);
  assert.ok(read('robots.txt').includes(origin + '/sitemap-index.xml'));
  assert.ok(read('404.html').includes('name="robots" content="noindex"'));
});

test('All links, fragment targets and resources resolve locally', () => {
  for (const html of [...sections.values(), read('404.html')]) {
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(tel:|mailto:)/.test(href)) continue;
      const url = new URL(href, origin);
      assert.equal(url.origin, origin);
      if (url.pathname.endsWith('/')) {
        const page = href.startsWith('#') ? html : sections.get(url.pathname);
        assert.ok(page, href);
        if (url.hash) assert.ok(page.includes(`id="${url.hash.slice(1)}"`), href);
      } else {
        assert.ok(existsSync('dist' + url.pathname), href);
      }
    }
    assert.ok(html.includes('hx-ext="preload"'));
    assert.ok(html.includes('preload="mouseover"'));
    assert.doesNotMatch(html, /hx-boost|<script type="module">/);
  }
  for (const html of sections.values()) {
    assert.ok(html.includes('tel:+420724093456'));
    assert.ok(html.includes('mailto:milan@cncporadenstvi.cz'));
  }
});

test('Responsive photos, no original files or Markdown in the deployment', () => {
  const files = readdirSync('dist', { recursive: true });
  assert.equal(files.some(f => f.startsWith('materials/') || /\.(md|png|jpg)$/.test(f)), false);
  for (const html of sections.values()) {
    const pictures = [...html.matchAll(/<picture[^>]*>(.*?)<\/picture>/gs)];
    assert.ok(pictures.length);
    for (const [, pic] of pictures) {
      assert.match(pic, /image\/avif/);
      assert.match(pic, /image\/webp/);
      assert.match(pic, /<img [^>]+\.jpeg".*alt="[^"]+"/);
      for (const [, asset] of pic.matchAll(/(\/_astro\/[^\s",]+) \d+w/g)) {
        assert.ok(existsSync('dist' + asset), asset);
      }
    }
  }
  assert.match(read('_headers'), /max-age=60\b/);
  assert.match(read('_headers'), /max-age=31536000, immutable/);
});
