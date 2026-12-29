# Zdroje a podmínky použití

## Fotografie

Oba soubory v adresáři `materials/` jsem porovnal s náhledy o šířce 1 280 px, na které odkazují stránky autorů na Pixabay. Odpovídá autor, identifikátor i obrazový obsah. Srovnání po převodu na 128 × 96 px ukázalo průměrnou absolutní odchylku 0,76, respektive 1,63 stupně na barevný kanál ze 255. Referenční náhledy se s webem nedistribuují.

### Soustružení

- [FelixDesignStudio, fotografie č. 4749540](https://pixabay.com/photos/metal-industrial-factory-industry-4749540/), zveřejněna 8. ledna 2020.
- Zdrojový soubor `felixdesignstudio-metal-4749540_1920.jpg` má SHA-256 `16646a5be15e3d9facf3630610b16f0cb3511a91de5276867ae98a5d2e56a054`.
- [Pixabay Content License](https://pixabay.com/service/terms/), oddíl 5. Bezplatné komerční použití a úpravy v rámci prezentace podléhají podmínkám licence. Snímek není součástí loga. Neslouží k samostatné distribuci nebo prodeji. Na snímku jsem neidentifikoval viditelné logo ani osobu.

### Frézování

- [gefrorene_wand, fotografie č. 1151344](https://pixabay.com/photos/milling-machining-industry-1151344/), zveřejněna 21. ledna 2016.
- Zdrojový soubor `gefrorene_wand-cnc-1151344_1920.jpg` má SHA-256 `0164a1b32739618f07bf015790fd39e0c86cae6333cfbd0c06443389208353f8`.
- Podle oddílu 4 [podmínek Pixabay](https://pixabay.com/service/terms/) se na obsah zveřejněný před 9. lednem 2019 vztahuje [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Umožňuje komerční použití a úpravy zdarma.
- Při místní přípravě WebP se použije pouze spodních 888 px fotografie. Horní část s označením výrobce zůstává mimo web. Soubor s jiným obsahem nebo rozměry vyžaduje novou kontrolu výřezu.

Fotografie jsou ilustrační. Neprokazují vlastnictví konkrétního stroje ani spolupráci s jeho výrobcem. Podmínky Pixabay upozorňují, že licence k fotografii sama o sobě nezajišťuje případná práva třetích stran. Při dalším použití zkontrolujte [omezení licence](https://pixabay.com/service/license-summary/). Pro veřejný web publikujte pouze výstup v `dist/`. Původní JPG ponechte v neveřejném úložišti zdrojů.

## Písmo a software

| Součást | Licence | Užití |
| --- | --- | --- |
| [IBM Plex Sans](https://github.com/IBM/plex) | SIL Open Font License 1.1 | Lokálně vložené variabilní soubory WOFF2 z balíčku Fontsource |
| [HTMX](https://github.com/bigskysoftware/htmx) a [Preload](https://htmx.org/extensions/preload/) | BSD Zero Clause | Lokální JavaScript pro přednačítání |
| [Astro](https://github.com/withastro/astro) a integrace Sitemap | MIT | Statické sestavení a mapa stránek |
| [Sharp](https://github.com/lovell/sharp) | Apache 2.0 | Zpracování obrázků při sestavení |

Instalované balíčky obsahují své licenční podmínky. Sestavení přikládá k veřejně dodaným fontům a knihovnám HTMX přesné kopie jejich licencí v `dist/licenses/`.

## Texty a grafika

Texty vycházejí z dodaného dokumentu `materials/CNC Poradenství.md`. Předpokládá se oprávnění provozovatele k využití těchto vlastních podkladů. Jméno a IČO vycházejí ze [záznamu ARES pro IČO 64474534](https://ares.gov.cz/ekonomicke-subjekty-v-be/rest/ekonomicke-subjekty/64474534). Adresu sídla dodal provozovatel. Názvy řídicích systémů slouží k popisu zkušeností provozovatele.

Značka, ikony a dekorativní technické výkresy byly vytvořeny pro tento web přímo v SVG bez externí sady ikon. Kóty a náčrty slouží pouze jako dekorace.
