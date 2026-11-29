// @ts-check
import { defineConfig } from "astro/config";
import { cpSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import sanity from "@sanity/astro";
import react from "@astrojs/react";

import node from "@astrojs/node";

import netlify from "@astrojs/netlify";

const require = createRequire(import.meta.url);

// https://astro.build/config
export default defineConfig({
  integrations: [
    {
      name: "catalogue-pdf-assets",
      hooks: {
        "astro:config:setup": ({ config }) => {
          const pdfRoot = dirname(require.resolve("pdfjs-dist/package.json"));
          const destination = fileURLToPath(
            new URL("pdfjs/", config.publicDir),
          );
          mkdirSync(destination, { recursive: true });
          for (const folder of ["cmaps", "standard_fonts", "wasm"]) {
            cpSync(join(pdfRoot, folder), join(destination, folder), {
              recursive: true,
            });
          }
        },
      },
    },
    sanity({
      projectId: "fnxn2v45",
      dataset: "production",
      useCdn: true,
      studioBasePath: "/admin",
    }),
    react(),
  ],

  // Preserve the original flat *.html URLs in the production output.
  build: { format: "file" },
  output: "server",
  adapter: netlify(),
});
