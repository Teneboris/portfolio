/**
 * Bündelt die Chat-Lambda zu backend/dist/index.mjs (Terraform zippt diesen Ordner).
 * Aufruf: npm run build:lambda
 */
import { build } from "esbuild";
import { mkdirSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outdir = resolve(root, "backend", "dist");
rmSync(outdir, { recursive: true, force: true });
mkdirSync(outdir, { recursive: true });

await build({
  entryPoints: [resolve(root, "backend", "lambda.ts")],
  outfile: resolve(outdir, "index.mjs"),
  bundle: true,
  platform: "node",
  target: "node22",
  format: "esm",
  minify: false,
  sourcemap: false,
  legalComments: "none",
  // Pakete wie "ai" nutzen CommonJS-Abhängigkeiten: require() im ESM-Bundle ermöglichen.
  banner: {
    js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);",
  },
  logLevel: "info",
});
