# Intrio / Eurodecor Astro

Faithful recreation of the Intrio reference in the existing Astro project. Original imagery, theme styles and browser scripts are served from `public`.

## Development

Run commands from this folder:

```sh
npm run dev -- --background
npm run astro -- dev status
npm run astro -- dev logs
npm run astro -- dev stop
npm run build
npm run preview
```

The dev URL is http://localhost:4321. Production files are written to `dist` with the original flat `.html` URLs.

## Editing

- `src/layouts/Layout.astro`: shared document and script loading.
- `src/components/intrio`: homepage sections, inner-page content, footer and information panel.
- `src/components/intrio/Header.astro` and `src/data/headers.json`: original header variants.
- `src/pages`: small Astro route wrappers.
- `public/js/site.js` and `public/css/site-fixes.css`: integration, keyboard controls and local form handling.

The catalogue reader uses `pdfjs-dist`. Astro copies its font, character map and image decoder assets to `public/pdfjs/` during development and build; this generated folder is not committed. `AUDIT.md` records the findings and plan; `QA.md` records verification and limitations. The Python migration helpers use the already available BeautifulSoup package and are optional; normal Astro development does not require Python.

## Catalogue pages and Netlify

The six separate route files in `src/pages/category/` select a PDF from `public/catalouges/`. To replace a catalogue, update the `pdf` prop in its route file with the exact filename, including capitalization. Canvas Collection currently uses the Euro Veneer PDF as an approved placeholder.

| URL | PDF |
| --- | --- |
| `/category/euro-veneers` | `EURO Veneer Folder 2026 Interactive.pdf` |
| `/category/canvas-collection-by-euro-veneers` | `EURO Veneer Folder 2026 Interactive.pdf` |
| `/category/euro-mica` | `EURO Mica Interactive.pdf` |
| `/category/zero-by-euro` | `Zero by EURO Interactive.pdf` |
| `/category/ess-by-euro` | `ESS Folder 2026 Interactive PDF.pdf` |
| `/category/pro-plus-by-euro-mica` | `Pro Plus 2026 Interactive.pdf` |

`src/layouts/CatalogueLayout.astro` and `src/scripts/catalogue-viewer.ts` provide the shared full-width reader. The site header scrolls away with the document. PDF text selection and document links are supported, with direct open/download links as a fallback.

Netlify configuration is included in `netlify.toml`: build from this repository's root with `npm run build` and publish `dist`. The six clean URLs are rewritten to the generated HTML files, so direct visits and refreshes work. Connect the desired domain in Netlify to serve these paths on that domain.

Contact, consultation and comment forms validate locally and explicitly state that no message has been sent. Configure a delivery backend before using these for real enquiries.

The original downloaded source folder is unchanged.
