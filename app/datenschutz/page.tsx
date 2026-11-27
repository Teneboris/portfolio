import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { legal, profile } from "@/lib/profile";

export const metadata: Metadata = { title: "Datenschutzerklärung", alternates: { canonical: "/datenschutz" } };

export default function DatenschutzPage() {
  return (
    <LegalLayout title="Datenschutzerklärung">
      <h2>1. Verantwortlicher</h2>
      <p>
        {profile.name}, {legal.street}, {legal.city}, Deutschland
        <br />
        E-Mail: <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>

      <h2>2. Hosting und Server-Logfiles</h2>
      <p>
        Diese Seite wird bei folgendem Anbieter gehostet: {legal.hosting}. Die Dateien liegen in einem
        Speicher in Frankfurt am Main und werden über ein weltweites Netzwerk von Servern (Content Delivery Network)
        ausgeliefert. Beim Aufruf der Seite verarbeitet der Anbieter technisch notwendige Daten (z. B.
        IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp), um die Seite auszuliefern und den Betrieb
        zu sichern. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und
        stabilen Betrieb). Von meiner Seite werden keine Zugriffsprotokolle ausgewertet.
      </p>

      <h2>3. Cookies und Tracking</h2>
      <p>
        Diese Seite setzt keine Cookies und verwendet keine Analyse- oder Tracking-Dienste. Schriftarten werden
        beim Bauen der Seite lokal eingebunden, beim Besuch wird keine Verbindung zu Schriftarten-Servern von
        Drittanbietern aufgebaut.
      </p>

      <h2>4. KI-Assistent (Chatbot)</h2>
      <p>Wenn du den KI-Assistenten nutzt, gilt zusätzlich:</p>
      <ul>
        <li>
          Deine eingegebenen Nachrichten werden an eine Funktion (AWS Lambda, Region Frankfurt) dieser Seite und von
          dort zur Beantwortung an den Dienst Amazon Bedrock der Amazon Web Services EMEA SARL (Luxemburg)
          übermittelt. Die Verarbeitung erfolgt mit einem Modell-Profil für die EU.
        </li>
        <li>
          Der Chat-Verlauf wird nicht gespeichert. Er liegt nur im Browser-Fenster und geht beim Neuladen der Seite
          verloren. Bei technischen Fehlern werden ausschließlich Fehlertyp und Statuscode protokolliert, nicht der
          Inhalt deiner Nachrichten.
        </li>
        <li>
          Zum Schutz vor Missbrauch wird deine IP-Adresse kurzzeitig im Arbeitsspeicher zur Begrenzung der
          Anfragen (Rate-Limit) verarbeitet. Sie wird nicht in einer Datenbank gespeichert.
        </li>
        <li>
          Bitte gib keine sensiblen oder persönlichen Daten in den Chat ein. Die Antworten werden automatisch
          erzeugt und können fehlerhaft sein.
        </li>
      </ul>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse, Besuchern eine interaktive
        Auskunft zu meinem Profil anzubieten). Mit Amazon Web Services besteht ein Vertrag zur
        Auftragsverarbeitung nach Art. 28 DSGVO.
      </p>

      <h2>5. Kontaktaufnahme per E-Mail</h2>
      <p>
        Wenn du mir eine E-Mail schreibst, verarbeite ich deine Angaben zur Bearbeitung deiner Anfrage.
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b oder f DSGVO. Die Daten werden gelöscht, sobald sie für den Zweck
        nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>6. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit
        und Widerspruch gegen die Verarbeitung (Art. 15 bis 21 DSGVO). Wende dich dazu an die oben genannte
        E-Mail-Adresse. Außerdem hast du das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren,
        zum Beispiel bei der Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen.
      </p>

      <p className="text-sm text-zinc-500">Stand: November 2026</p>
    </LegalLayout>
  );
}
