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
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim();
if (!siteUrl) {
  console.warn("WARNUNG: NEXT_PUBLIC_SITE_URL ist leer. Der Chatbot nennt dann http://localhost:3000 als Portfolio-Link.");
}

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
  // Öffentliche Adresse der Seite fest ins Bündel schreiben (Lambda hat diese Variable nicht).
  define: {
    "process.env.NEXT_PUBLIC_SITE_URL": JSON.stringify(siteUrl),
  },
  // Pakete wie "ai" nutzen CommonJS-Abhängigkeiten: require() im ESM-Bundle ermöglichen.
  banner: {
    js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);",
  },
  logLevel: "info",
});
