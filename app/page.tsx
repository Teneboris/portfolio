import Link from "next/link";
import ChatWidget from "@/components/ChatWidget";
import OpenChatButton from "@/components/OpenChatButton";
import {
  education,
  experience,
  languages,
  profile,
  projects,
  skills,
  stats,
} from "@/lib/profile";

const nav = [
  { href: "#about", label: "Über mich" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projekte" },
  { href: "#experience", label: "Erfahrung" },
  { href: "#contact", label: "Kontakt" },
];

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-14">
      <h2 className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

// Strukturierte Daten für Suchmaschinen (nur öffentliche Angaben).
const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Wuppertal", addressCountry: "DE" },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: skills.flatMap((s) => s.items).slice(0, 25),
}).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personJsonLd }} />
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-background/70 backdrop-blur dark:border-emerald-900/50">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3 text-sm">
          <a href="#top" className="font-semibold">
            {profile.name}
          </a>
          <ul className="hidden gap-6 sm:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-zinc-600 hover:text-emerald-400 dark:text-zinc-300">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="mx-auto w-full max-w-5xl px-6">
        <section className="py-20 sm:py-28">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-700/60 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
            {profile.availability} · {profile.region}
          </p>
          <p className="mb-3 text-sm font-medium text-emerald-400">{profile.headline}</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
          <p className="mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">{profile.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <OpenChatButton>
              <span aria-hidden>✨</span> Frag meinen KI-Assistenten
            </OpenChatButton>
            <a
              href={profile.cvFile}
              download
              className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-emerald-800 dark:hover:bg-emerald-950"
            >
              Lebenslauf (PDF)
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:border-emerald-800 dark:hover:bg-emerald-950"
            >
              Kontakt aufnehmen
            </a>
          </div>
          <dl className="mt-12 grid gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div
                key={s.value}
                className="rounded-xl border border-zinc-200 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30"
              >
                <dt className="text-xl font-bold text-emerald-300">{s.value}</dt>
                <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section id="about" title="Über mich">
          <p className="max-w-3xl leading-relaxed text-zinc-700 dark:text-zinc-300">{profile.about}</p>
          <ul className="mt-6 flex flex-wrap gap-2 text-sm">
            {languages.map((l) => (
              <li key={l.name} className="rounded-full border border-zinc-300 px-3 py-1 dark:border-zinc-700">
                {l.name} · {l.level}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-6 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group} className="rounded-xl border border-zinc-200 p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <h3 className="mb-3 font-semibold">{s.group}</h3>
                <ul className="flex flex-wrap gap-2 text-sm">
                  {s.items.map((i) => (
                    <li key={i} className="rounded-md bg-zinc-100 px-2 py-1 dark:bg-emerald-900/40 dark:text-emerald-100">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projekte">
          <div className="grid gap-6">
            {projects.map((p) => (
              <article key={p.title} className="rounded-xl border border-zinc-200 p-6 transition dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:hover:border-emerald-600/60">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <span className="text-sm text-zinc-500">{p.period}</span>
                </div>
                <p className="mt-2 text-zinc-700 dark:text-zinc-300">{p.summary}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
                  {p.highlights.map((h) =>
                    h.startsWith("> ") ? (
                      <li key={h} className="ml-5 list-[circle]">
                        {h.slice(2)}
                      </li>
                    ) : (
                      <li key={h}>{h}</li>
                    ),
                  )}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                      {t}
                    </li>
                  ))}
                </ul>
                {p.link && (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-medium text-emerald-400 hover:underline"
                  >
                    {p.link.label} ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Berufserfahrung & Ausbildung">
          <div className="space-y-8">
            {experience.map((j) => (
              <div key={j.role + j.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">
                    {j.role} · {j.company}
                    {j.location ? `, ${j.location}` : ""}
                  </h3>
                  <span className="text-sm text-zinc-500">{j.period}</span>
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
                  {j.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="mb-3 font-semibold">Ausbildung & Zertifikate</h3>
              <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                {education.map((e) => (
                  <li key={e.title}>
                    {e.title} · {e.place}
                    {e.period ? ` (${e.period})` : ""}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" title="Kontakt">
          <p className="mb-4 text-zinc-700 dark:text-zinc-300">
            Du hast eine Frage oder ein Projekt? Schreib mir oder frag direkt den KI-Assistenten unten rechts.
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              E-Mail:{" "}
              <a className="text-emerald-400 hover:underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              Lebenslauf:{" "}
              <a className="text-emerald-400 hover:underline" href={profile.cvFile} download>
                PDF herunterladen
              </a>
            </li>
            <li>
              GitHub:{" "}
              <a className="text-emerald-400 hover:underline" href={profile.github} target="_blank" rel="noopener noreferrer">
                {profile.github.replace("https://", "")}
              </a>
            </li>
            <li>
              LinkedIn:{" "}
              <a className="text-emerald-400 hover:underline" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                {profile.linkedin.replace("https://www.", "")}
              </a>
            </li>
          </ul>
        </Section>
      </main>

      <footer className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500 dark:border-emerald-900/50">
        © {profile.name} ·{" "}
        <Link href="/impressum" className="hover:text-emerald-400">
          Impressum
        </Link>{" "}
        ·{" "}
        <Link href="/datenschutz" className="hover:text-emerald-400">
          Datenschutz
        </Link>
      </footer>

      <ChatWidget />
    </>
  );
}
