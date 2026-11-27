/**
 * Startet den lokalen Chat-API-Server (backend/dev-server.ts) mit esbuild und liest .env.
 * Aufruf: npm run dev:api
 */
import { build } from "esbuild";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outfile = resolve(root, "backend", "dist", "dev-server.mjs");

await build({
  entryPoints: [resolve(root, "backend", "dev-server.ts")],
  outfile,
  bundle: true,
  platform: "node",
  target: "node22",
  format: "esm",
  packages: "external", // node_modules zur Laufzeit laden
  logLevel: "warning",
});

const args = [];
const envFile = resolve(root, ".env");
if (existsSync(envFile)) args.push(`--env-file=${envFile}`);
args.push(outfile);

const child = spawn(process.execPath, args, { stdio: "inherit", cwd: root });
child.on("exit", (code) => process.exit(code ?? 0));
