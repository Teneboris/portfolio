/**
 * Erzeugt public/Lebenslauf_Boris_Fotso_Tene.pdf aus lib/profile.ts.
 * Enthält bewusst KEINE Privatadresse, kein Geburtsdatum, keine Telefonnummer.
 * Aufruf: npm run cv   (Node >= 22.18 mit Type-Stripping)
 */
import { createWriteStream, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";
import {
  education,
  experience,
  languages,
  profile,
  projects,
  skills,
} from "../lib/profile.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "public", profile.cvFile.replace(/^\//, ""));
mkdirSync(dirname(out), { recursive: true });

const GREEN = "#047857";
const TEXT = "#1f2937";
const MUTED = "#6b7280";

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 48, bottom: 48, left: 52, right: 52 },
  info: { Title: `Lebenslauf ${profile.name}`, Author: profile.name },
});
doc.pipe(createWriteStream(out));

const width = () => doc.page.width - doc.page.margins.left - doc.page.margins.right;

function section(title) {
  doc.moveDown(0.9);
  doc.font("Helvetica-Bold").fontSize(12).fillColor(GREEN).text(title.toUpperCase(), { characterSpacing: 0.6 });
  const y = doc.y + 2;
  doc.moveTo(doc.page.margins.left, y).lineTo(doc.page.margins.left + width(), y).lineWidth(0.8).strokeColor(GREEN).stroke();
  doc.moveDown(0.5);
  doc.fillColor(TEXT);
}

function heading(left, right) {
  doc.font("Helvetica-Bold").fontSize(10.5).fillColor(TEXT);
  const y = doc.y;
  doc.text(left, doc.page.margins.left, y, { width: width() - 110, continued: false });
  const afterLeft = doc.y;
  if (right) {
    doc.font("Helvetica").fontSize(9.5).fillColor(MUTED).text(right, doc.page.margins.left + width() - 105, y, { width: 105, align: "right" });
  }
  doc.y = afterLeft;
  doc.x = doc.page.margins.left;
  doc.fillColor(TEXT);
}

/** Wandelt "> "-markierte Einträge in verschachtelte Listen um. */
function nest(items) {
  const result = [];
  for (const item of items) {
    if (item.startsWith("> ") && result.length) {
      const last = result[result.length - 1];
      if (Array.isArray(last)) last.push(item.slice(2));
      else result.push([item.slice(2)]);
    } else {
      result.push(item);
    }
  }
  return result;
}

function bullets(items) {
  doc.font("Helvetica").fontSize(9.5).fillColor(TEXT);
  doc.list(nest(items), { bulletRadius: 1.4, textIndent: 11, bulletIndent: 0, itemIndent: 0, lineGap: 1 });
  doc.x = doc.page.margins.left;
}

// Kopfbereich: Text links, rundes Foto rechts (falls public/cv.foto.png existiert)
const PHOTO = resolve(root, "public", "cv.foto.png");
const PHOTO_D = 84; // Durchmesser in pt
const hasPhoto = existsSync(PHOTO);
const left = doc.page.margins.left;
const top = doc.page.margins.top;
const headerWidth = hasPhoto ? width() - PHOTO_D - 18 : width();

if (hasPhoto) {
  const cx = left + width() - PHOTO_D / 2;
  const cy = top + PHOTO_D / 2;
  // Ausschnitt im Originalbild (518x461 px): Kopf und Schultern um (232, 165), Radius 165 px.
  const focus = { x: 232, y: 165, r: 165 };
  const scale = PHOTO_D / 2 / focus.r;
  doc.save();
  doc.circle(cx, cy, PHOTO_D / 2).clip();
  doc.image(PHOTO, cx - focus.x * scale, cy - focus.y * scale, { scale });
  doc.restore();
  doc.circle(cx, cy, PHOTO_D / 2).lineWidth(1.5).strokeColor(GREEN).stroke();
}

doc.x = left;
doc.y = top;
doc.font("Helvetica-Bold").fontSize(24).fillColor(GREEN).text(profile.name, { width: headerWidth });
doc.font("Helvetica").fontSize(11).fillColor(TEXT).text(profile.headline, { width: headerWidth });
doc.moveDown(0.3);
doc.fontSize(9.5).fillColor(MUTED);
doc.text(`${profile.email}  |  ${profile.location}`, { width: headerWidth });
doc.text(`${profile.linkedin.replace("https://www.", "")}  |  ${profile.github.replace("https://", "")}`, { width: headerWidth });
doc.text(`${profile.availability}  |  Einsatzgebiet: ${profile.region}`, { width: headerWidth });
if (hasPhoto) doc.y = Math.max(doc.y, top + PHOTO_D);

section("Profil");
doc.font("Helvetica").fontSize(9.5).fillColor(TEXT).text(profile.about, { align: "left", lineGap: 1.5 });

section("Skills");
for (const s of skills) {
  doc.font("Helvetica-Bold").fontSize(9.5).fillColor(TEXT).text(`${s.group}: `, { continued: true });
  doc.font("Helvetica").text(s.items.join(", "), { lineGap: 1 });
  doc.moveDown(0.2);
}
doc.font("Helvetica-Bold").text("Sprachen: ", { continued: true });
doc.font("Helvetica").text(languages.map((l) => `${l.name} (${l.level})`).join(", "));

section("Berufserfahrung");
for (const j of experience) {
  heading(`${j.role} | ${j.company}${j.location ? `, ${j.location}` : ""}`, j.period);
  doc.moveDown(0.2);
  bullets(j.points);
  doc.moveDown(0.6);
}

section("Projekte");
for (const p of projects) {
  heading(p.title, p.period);
  doc.moveDown(0.1);
  doc.font("Helvetica").fontSize(9.5).fillColor(TEXT).text(p.summary, { lineGap: 1 });
  doc.font("Helvetica-Oblique").fontSize(9).fillColor(MUTED).text(`Technologien: ${p.tech.join(", ")}`);
  // Lokale Adressen (ohne NEXT_PUBLIC_SITE_URL) nicht ins PDF schreiben.
  if (p.link && !/localhost|127\.0\.0\.1/.test(p.link.href)) {
    doc.font("Helvetica").fontSize(9).fillColor(GREEN).text(p.link.href, { link: p.link.href, underline: true });
  }
  doc.fillColor(TEXT);
  doc.moveDown(0.6);
}

section("Ausbildung & Zertifikate");
for (const e of education) {
  heading(`${e.title} | ${e.place}`, e.period);
  doc.moveDown(0.3);
}

doc.end();
console.log(`PDF erzeugt: ${out}`);
