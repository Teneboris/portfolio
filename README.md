# Portfolio mit KI-Assistent

Next.js 16, Tailwind CSS und Vercel AI SDK. Der Chatbot nutzt AWS Bedrock (Standard: Amazon Nova Lite, EU-Profil).

## Lokal starten

```bash
npm install
cp .env.example .env.local   # Windows: Copy-Item .env.example .env.local
npm run dev                  # http://localhost:3000
```

Trage in `.env.local` ein: `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` und optional `BEDROCK_MODEL_ID`.
Zugangsdaten gehören nie in den Code und nie ins Repository (`.env*` ist ignoriert).

## Inhalte pflegen

Alle Inhalte stehen in **`lib/profile.ts`** und werden von der Seite und vom Chatbot gemeinsam genutzt.
Nach Änderungen den Lebenslauf neu erzeugen:

```bash
npm run cv    # schreibt public/Lebenslauf_Boris_Fotso_Tene.pdf (ohne Adresse, Geburtsdatum, Telefon)
```

## Vor dem Deployment

1. **Rechtliches:** In `lib/profile.ts` unter `legal` Anschrift und Hosting-Anbieter eintragen.
   Solange `[Platzhalter]` drinstehen, bricht der Produktiv-Build auf Vercel ab (`scripts/check-placeholders.mjs`).
   Impressum und Datenschutz sind Vorlagen und keine Rechtsberatung.
2. **Links prüfen:** GitHub, LinkedIn, Demo-Links.
3. **AWS-Kostenschutz:** In AWS Billing unter *Budgets* ein Monatsbudget (zum Beispiel 5 USD) mit E-Mail-Alarm anlegen.
4. **IAM minimal halten:** Der Benutzer braucht nur diese Policy (Modell anpassen, falls du ein anderes nutzt):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["bedrock:InvokeModel", "bedrock:InvokeModelWithResponseStream"],
      "Resource": [
        "arn:aws:bedrock:eu-central-1:*:inference-profile/eu.amazon.nova-lite-v1:0",
        "arn:aws:bedrock:*::foundation-model/amazon.nova-lite-v1:0"
      ]
    }
  ]
}
```

## Deployment auf Vercel

1. Repository auf GitHub pushen (`private/` und `.env*` sind per `.gitignore` ausgeschlossen).
2. Auf vercel.com das Repository importieren (Framework wird als Next.js erkannt).
3. Unter *Settings → Environment Variables* setzen:

| Variable | Wert |
|---|---|
| `AWS_REGION` | `eu-central-1` |
| `AWS_ACCESS_KEY_ID` | Schlüssel des IAM-Benutzers |
| `AWS_SECRET_ACCESS_KEY` | Secret des IAM-Benutzers |
| `BEDROCK_MODEL_ID` | `eu.amazon.nova-lite-v1:0` |
| `NEXT_PUBLIC_SITE_URL` | Deine Domain, zum Beispiel `https://boris-fotso-tene.de` (für Links in Suchmaschinen und Vorschaubildern) |

4. Deployen. Danach auf der Live-Seite den Chat mit ein paar Fragen testen, auch mit Fragen außerhalb des Themas.

### Hinweis zum Rate-Limit

`lib/rate-limit.ts` zählt im Arbeitsspeicher pro Serverinstanz. Auf Vercel ist das nur eine grobe Bremse.
Für ein striktes Limit ein gemeinsames Redis (zum Beispiel Upstash) verwenden.

## Projektstruktur

| Pfad | Inhalt |
|---|---|
| `app/page.tsx` | Startseite |
| `app/api/chat/route.ts` | Chat-API (Bedrock, Prompt, Limits) |
| `components/ChatWidget.tsx` | Chat-Oberfläche |
| `lib/profile.ts` | Alle Inhalte und Wissen des Chatbots |
| `scripts/generate-cv.mjs` | Erzeugt das Lebenslauf-PDF |
| `app/impressum`, `app/datenschutz` | Rechtliche Seiten |
