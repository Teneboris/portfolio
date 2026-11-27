# Portfolio mit KI-Assistent

Next.js 16 (statischer Export), Tailwind CSS, Vercel AI SDK und AWS Bedrock.
Betrieb auf AWS: Seite in S3 hinter CloudFront, Chat als Lambda mit Streaming, Infrastruktur mit Terraform, Deployment mit GitHub Actions.

## Architektur

```
GitHub (Push auf main)
  └─ GitHub Actions: Lint → Build (out/) → S3-Upload → CloudFront-Invalidierung → Lambda-Update
                     Anmeldung bei AWS per OIDC (keine Schlüssel in GitHub)

Besucher ─▶ CloudFront (HTTPS) ─┬─ /*      ▶ S3 (privat, nur über CloudFront erreichbar)
                                └─ /api/*  ▶ Lambda Function URL (Streaming) ─▶ Bedrock (Nova Lite)
```

- Die Seite ist rein statisch (`next build` erzeugt `out/`).
- Die Chat-Logik liegt in `backend/` und läuft als Lambda. Sie liest ihre Bedrock-Rechte aus der IAM-Rolle, es gibt keine AWS-Schlüssel im Code oder im Browser.
- CloudFront schickt ein geheimes Header-Feld (`x-origin-verify`) mit. Die Lambda lehnt Aufrufe ohne dieses Geheimnis ab, damit die Function URL nicht an CloudFront vorbei benutzt wird.

## Lokal entwickeln

```bash
npm install
```

In `.env` stehen für die lokale Entwicklung `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` (und optional `BEDROCK_MODEL_ID`). Die Datei wird nie eingecheckt.

Zwei Terminals:

```bash
npm run dev:api   # Chat-API auf http://localhost:8787 (gleicher Code wie in der Lambda)
npm run dev       # Seite auf http://localhost:3000, /api/chat wird an die lokale API weitergeleitet
```

Statischen Export lokal ansehen:

```bash
npm run build     # erzeugt out/
npm run preview   # serviert out/ (der Chat funktioniert dort nicht, er braucht die Lambda)
```

Lambda lokal testen (ohne AWS-Deployment):

```bash
npm run build:lambda
node --env-file=.env scripts/smoke-lambda.mjs
```

## Inhalte pflegen

Alle Inhalte stehen in **`lib/profile.ts`** und werden von der Seite und vom Chatbot gemeinsam genutzt.
Nach Änderungen den Lebenslauf neu erzeugen:

```bash
npm run cv    # schreibt public/Lebenslauf_Boris_Fotso_Tene.pdf (ohne Adresse, Geburtsdatum, Telefon)
```

`app/icon.png` und `app/opengraph-image.png` sind statische Bilder. Ändern sich Name, Rolle oder Verfügbarkeit, müssen sie neu erstellt werden.

## Einmalig: AWS-Infrastruktur mit Terraform anlegen

Voraussetzungen: AWS-Konto, [AWS CLI](https://aws.amazon.com/cli/) mit einem Profil, das IAM, S3, CloudFront und Lambda anlegen darf (Administrator-Rechte für die Ersteinrichtung), [Terraform](https://developer.hashicorp.com/terraform/install) >= 1.6.
Der bisherige IAM-Benutzer nur für Bedrock reicht dafür **nicht**.

```bash
npm run build:lambda        # erzeugt backend/dist/index.mjs (wird von Terraform ins Lambda-Paket gelegt)
cd infra
terraform init
terraform plan              # prüfen, was angelegt wird
terraform apply             # nach Bestätigung anlegen
terraform output            # Werte für GitHub notieren  
```

Hinweise:
- Existiert im AWS-Konto schon ein OIDC-Provider für GitHub (IAM → Identity providers), vor `apply` in `infra/terraform.tfvars` setzen: `create_github_oidc_provider = false` (Vorlage: `infra/terraform.tfvars.example`).
- Der Modellzugriff für Nova Lite muss in Bedrock für die Region freigeschaltet sein.
- Der Terraform-State liegt lokal in `infra/` (nicht einchecken, enthält das Origin-Geheimnis). Sichere ihn oder verschiebe ihn später in einen S3-Backend.

## GitHub einrichten

Unter *Settings → Secrets and variables → Actions → Variables* (Reiter **Variables**, nicht Secrets) diese Repository-Variablen anlegen. Die Werte liefert `terraform output`:

| Variable | Terraform-Output |
|---|---|
| `AWS_REGION` | `aws_region` |
| `AWS_ROLE_ARN` | `github_deploy_role_arn` |
| `S3_BUCKET` | `bucket_name` |
| `CLOUDFRONT_DISTRIBUTION_ID` | `cloudfront_distribution_id` |
| `LAMBDA_FUNCTION_NAME` | `lambda_function_name` |
| `SITE_URL` | `site_url` (später die eigene Domain) |

Danach `git push` auf `main` oder im Reiter *Actions* den Workflow *Build und Deploy* manuell starten.
Pull Requests werden nur gebaut und geprüft, nicht deployt. Deployen darf nur der Branch `main` dieses Repositorys.

## Vor dem ersten Deployment

1. **Rechtliches:** In `lib/profile.ts` unter `legal` stehen Anschrift und Hosting-Anbieter. Solange `[Platzhalter]` drinstehen, bricht der Build in GitHub Actions ab. Impressum und Datenschutz sind Vorlagen und keine Rechtsberatung.
2. **Links prüfen:** GitHub, LinkedIn, Demo-Links.
3. **Kostenschutz:** In AWS Billing unter *Budgets* ein Monatsbudget (zum Beispiel 5 USD) mit E-Mail-Alarm anlegen.
4. Nach dem Deployment den Chat auf der Live-Seite testen, auch mit Fragen außerhalb des Themas.

## Kosten und Schutz vor Missbrauch

- S3, CloudFront (Preisklasse 100) und Lambda kosten bei einem Portfolio meist wenige Cent bis Euro pro Monat. Bedrock rechnet pro Token ab.
- `backend/` begrenzt Nachrichtenlänge, Ausgabelänge und Anfragen pro IP (Zähler im Speicher der jeweiligen Lambda-Instanz, also nur eine grobe Bremse).
- Für ein striktes Limit gibt es zwei Wege: AWS WAF mit ratenbasierter Regel vor CloudFront (rund 6 USD pro Monat) oder ein gemeinsames Redis/DynamoDB für den Zähler.

## Eigene Domain später

Domain registrieren (Route 53 oder anderer Anbieter), in *us-east-1* ein ACM-Zertifikat anlegen, in `infra/cloudfront.tf` `aliases` und `viewer_certificate` ergänzen, DNS auf CloudFront zeigen lassen und die GitHub-Variable `SITE_URL` anpassen.

## Aufräumen

```bash
cd infra && terraform destroy
```

## Projektstruktur

| Pfad | Inhalt |
|---|---|
| `app/` | Seiten (Startseite, Impressum, Datenschutz), Metadaten |
| `components/ChatWidget.tsx` | Chat-Oberfläche |
| `backend/chat-core.ts` | Chat-Logik (Prompt, Limits, Bedrock) |
| `backend/lambda.ts` | Lambda-Adapter mit Streaming und Origin-Prüfung |
| `backend/dev-server.ts` | Lokaler Chat-Server für die Entwicklung |
| `lib/profile.ts` | Alle Inhalte und das Wissen des Chatbots |
| `infra/` | Terraform: S3, CloudFront, Lambda, IAM, GitHub-OIDC |
| `.github/workflows/deploy.yml` | CI/CD-Pipeline |
| `scripts/` | Lambda-Bündel, Lebenslauf-PDF, Rauchtest, Prüfung auf Platzhalter |
