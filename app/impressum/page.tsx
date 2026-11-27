import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { legal, profile } from "@/lib/profile";

export const metadata: Metadata = { title: "Impressum", alternates: { canonical: "/impressum" } };

export default function ImpressumPage() {
  return (
    <LegalLayout title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {profile.name}
        <br />
        {legal.street}
        <br />
        {legal.city}
        <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Die Inhalte dieser Seite wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität
        der Inhalte kann jedoch keine Gewähr übernommen werden. Antworten des KI-Assistenten werden automatisch
        erzeugt und können Fehler enthalten. Verbindlich sind allein die Angaben auf dieser Seite und im
        Lebenslauf.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Diese Seite enthält Links zu externen Webseiten Dritter, auf deren Inhalte ich keinen Einfluss habe. Für
        diese fremden Inhalte kann keine Gewähr übernommen werden. Verantwortlich ist stets der jeweilige Anbieter
        oder Betreiber der verlinkten Seiten.
      </p>
    </LegalLayout>
  );
}
