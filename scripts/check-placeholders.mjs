/**
 * Bricht den Produktiv-Build ab, solange im Impressum/Datenschutz noch Platzhalter
 * in eckigen Klammern stehen (z. B. "[Straße und Hausnummer]").
 * Läuft vor `next build` (npm "prebuild"). Lokal und in Preview-Deployments nur Warnung.
 */
import { legal } from "../lib/profile.ts";

const open = Object.entries(legal).filter(([, v]) => /\[[^\]]+\]/.test(String(v)));
if (open.length === 0) {
  console.log("Rechtliche Angaben vollständig.");
  process.exit(0);
}

const list = open.map(([k, v]) => `  - legal.${k}: ${v}`).join("\n");
const isProduction = process.env.VERCEL_ENV === "production" || process.env.CHECK_LEGAL === "strict";
const message = `Unvollständige Angaben in lib/profile.ts (legal):\n${list}`;

if (isProduction) {
  console.error(`FEHLER: ${message}\nBitte ausfüllen, bevor die Seite veröffentlicht wird.`);
  process.exit(1);
}
console.warn(`WARNUNG: ${message}\n(Produktiv-Build bricht hier ab.)`);
