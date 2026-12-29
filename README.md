# CNC poradenství

Český statický web pro Milana Hejla. Obsahuje úvodní stránku, tři služby, přehled technologií, kontakt a vlastní chybovou stránku. Astro vygeneruje samostatné HTML dokumenty. Web nepotřebuje serverové funkce, API, databázi ani externí CDN.

## Lokální spuštění

Použijte Node.js 24 a pnpm 11. Přesné verze jsou v `.node-version` a v poli `packageManager` v `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Produkční sestavení a kontrola výstupu

```sh
pnpm check
pnpm build
pnpm test
pnpm preview
```

Příkaz `pnpm test` pracuje s již sestavenou složkou `dist/`. Prověřuje interní odkazy, metadata, strukturovaná data, sitemapu, kontakt, formáty fotografií a nepřítomnost původních zdrojů. Při lokálním náhledu Astro použijte adresu vypsanou v terminálu.

## Cloudflare Pages

Pro sestavení ze zdrojů připojte v Pages soukromý repozitář s projektem včetně obou souborů WebP v `src/assets/`. Složka `materials/` je lokální a pro sestavení není potřeba. Dodržte podmínky v [přehledu licencí](LICENSES.md).

| Nastavení | Hodnota |
| --- | --- |
| Produkční větev | `main` |
| Kořen projektu | kořen repozitáře |
| Framework preset | Astro |
| Build command | `pnpm build` |
| Build output directory | `dist` |
| NODE_VERSION | `24.24.0` |
| PNPM_VERSION | `11.25.0` |

Použijte stejné verze pro produkci a náhledy. Pages spustí instalaci závislostí a sestavení. Astro zkomprimuje HTML, Vite minifikuje CSS a JS a Sharp připraví varianty AVIF, WebP a JPEG. Stránky nepoužívají SPA fallback. Vlastní soubor `404.html` se nachází přímo v kořeni výstupu.

Pro místní kontrolu hlaviček a směrování v emulátoru Pages lze po sestavení spustit tento příkaz.

```sh
pnpm dlx wrangler pages dev dist --port 8788
```

Soubor `public/_headers` nastavuje minutovou cache dokumentů a roční cache verzovaných souborů v `/_astro/`. HTMX Preload během najetí na interní odkaz načítá HTML do cache prohlížeče. Kliknutí zůstává běžnou navigací. Galerie a navigace fungují bez externích skriptů. Bez JavaScriptu zůstává dostupné menu, první snímek galerie a všechny stránky.

### Doména a kontrola po zveřejnění

V Pages přidejte vlastní doménu `cncporadenstvi.cz` a ověřte DNS a HTTPS. Tato doména vychází z kontaktního e-mailu. Při změně upravte `site` v `astro.config.mjs`, URL v `public/robots.txt` a očekávanou doménu v testu. Případné další produkční domény přesměrujte na kanonickou variantu.

Po nasazení zkontrolujte návratové kódy pro úvod, vnitřní stránky a neznámou cestu, obsah `/sitemap-index.xml`, dostupnost všech fotografií, chování menu, telefonu a e-mailu. U produkční domény ověřte, že nevrací hlavičku `X-Robots-Tag: noindex`. V prohlížeči zopakujte audit Lighthouse pro mobil a desktop.

## Úpravy obsahu

- V `src/content.ts` jsou kontakty, popis služeb, stroje a řídicí systémy. Při změně kontaktů upravte rovněž popis stránky v `src/pages/kontakt.astro` a kontrolní údaje v testu.
- Komponenty a rozvržení jsou v `src/components/` a `src/layouts/`, společné styly v `src/styles/site.css`.
- Při změně originálů v `materials/` ověřte výřez frézy ve skriptu a spusťte lokálně `node scripts/prepare-photos.mjs`. Zkontrolujte výsledek a zahrňte změny v `src/assets/` do commitu. Postup a licenční zdroje uvádí [LICENSES.md](LICENSES.md).
- Složky `public/licenses/` a `dist/` vznikají automaticky. Ruční úpravy těchto kopií se při příštím sestavení přepíšou.
