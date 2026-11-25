import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

// Check the actual files selected by the six routes. A PDF can have valid page
// metadata while its damaged compressed streams render as blank pages.
const root = new URL('../', import.meta.url);
const routes = new URL('src/pages/category/', root);
const checked = new Set();
for (const route of await readdir(routes)) {
  if (!route.endsWith('.astro')) continue;
  const source = await readFile(new URL(route, routes), 'utf8');
  const filename = source.match(/\bpdf="([^"]+)"/)?.[1];
  assert(filename, `${route}: missing PDF filename`);
  if (checked.has(filename)) continue;
  const data = new Uint8Array(await readFile(new URL(`public/catalouges/${filename}`, root)));
  const loading = getDocument({
    data,
    stopAtErrors: true,
    cMapUrl: new URL('node_modules/pdfjs-dist/cmaps/', root).href,
    cMapPacked: true,
    standardFontDataUrl: new URL('node_modules/pdfjs-dist/standard_fonts/', root).href,
    wasmUrl: new URL('node_modules/pdfjs-dist/wasm/', root).href,
  });
  try {
    const pdf = await loading.promise;
    for (const number of new Set([1, pdf.numPages])) {
      const page = await pdf.getPage(number);
      const operators = await page.getOperatorList();
      assert(operators.fnArray.length > 0, `${filename}: page ${number} is empty or corrupted`);
      page.cleanup();
    }
    console.log(`PASS ${filename} (${pdf.numPages} pages; first and last page decoded)`);
    checked.add(filename);
  } finally {
    await loading.destroy();
  }
}
