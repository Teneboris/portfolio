/**
 * Zentrale Profildaten. Werden von der Webseite UND vom Chatbot genutzt.
 * Bewusst NICHT enthalten: Privatadresse, Geburtsdatum, Telefonnummer.
 */

export type Project = {
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  tech: string[];
  link?: { label: string; href: string };
  /** Zusatzinfo nur für den Chatbot (wird nicht auf der Seite angezeigt). */
  note?: string;
};

export type Job = {
  role: string;
  company: string;
  location?: string;
  period: string;
  points: string[];
};

/**
 * Öffentliche Adresse dieser Seite. Kommt beim Bauen aus NEXT_PUBLIC_SITE_URL
 * (GitHub-Variable SITE_URL). Wird auch ins Lambda-Bündel eingesetzt, damit der
 * Chatbot den richtigen Link nennt. Lokal: http://localhost:3000.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000").replace(/\/+$/, "");

export const profile = {
  name: "Boris Fotso Tene",
  headline: "Full-Stack-Entwickler · Softwaretester · DevOps-Ingenieur",
  tagline:
    "Ich baue Webanwendungen, Cloud-Infrastruktur auf AWS und KI-gestützte Systeme (RAG) – von der Idee bis zum automatisierten Deployment.",
  about:
    "Engagement und Entschlossenheit gehören zu meinen zentralen Werten. Sie ermöglichen es mir, Aufgaben mit Ausdauer, Sorgfalt und Verantwortungsbewusstsein zu verfolgen. Als engagierter und neugieriger Mensch lerne ich kontinuierlich dazu und bringe mich aktiv ein. Mit meiner positiven Haltung und ausgeprägten Teamorientierung trage ich zu einem konstruktiven und motivierenden Arbeitsumfeld bei.",
  email: "fotsotene@gmail.com",
  // Bitte prüfen: Die Handles stammen aus dem Lebenslauf-PDF.
  github: "https://github.com/Teneboris",
  linkedin: "https://www.linkedin.com/in/boris-fotso-tene",
  location: "Wuppertal, Deutschland",
  availability: "Ab sofort verfügbar",
  region: "Deutschlandweit",
  /** Datei in /public (wird mit `npm run cv` aus diesen Daten erzeugt, ohne private Daten). */
  cvFile: "/Lebenslauf_Boris_Fotso_Tene.pdf",
};

/** Belegbare Kennzahlen für den Hero-Bereich (alle aus dem Lebenslauf). */
export const stats = [
  { value: "ca. 130.000", label: "Geschäftspartner migriert (SAP S/4HANA)" },
  { value: "Tausende PDFs", label: "RAG-Ingestion bei konstantem Speicherverbrauch" },
  { value: "Zero-Downtime", label: "Canary-Deployments mit Terraform auf AWS" },
];

/**
 * Angaben für Impressum und Datenschutz.
 * WICHTIG: Platzhalter in eckigen Klammern vor dem Deployment ersetzen.
 */
export const legal = {
  street: "Berliner Straße 90",
  city: "42275 Wuppertal",
  hosting: "Amazon Web Services EMEA SARL, 38 Avenue John F. Kennedy, L-1855 Luxemburg (Amazon S3 und Amazon CloudFront)",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Sprachen & Frameworks", items: ["Java", "TypeScript", "Python (Automatisierung, z. B. PowerPoint-Generierung)", "HTML5", "CSS3", "Spring Boot", "Angular", "React (Hooks)", "JUnit", "Selenium"] },
  { group: "Cloud & IaC", items: ["AWS (Lambda, API Gateway, DynamoDB, S3, CloudFront, Cognito, SES, Route53, EKS, ECS, Bedrock)", "Terraform", "CloudFormation", "AWS SAM"] },
  { group: "DevOps", items: ["Docker", "Kubernetes", "Helm", "ArgoCD", "GitLab CI", "Jenkins", "Prometheus", "Grafana"] },
  { group: "Datenbanken", items: ["MySQL", "PostgreSQL / pgvector", "MongoDB", "DynamoDB", "Elasticsearch"] },
  { group: "KI & RAG", items: ["LangChain", "LangGraph", "LangSmith", "Ollama", "OpenWebUI", "AWS Bedrock", "RAG-Systeme", "LLM-Integration", "FastAPI"] },
  { group: "Qualität & Tools", items: ["ISTQB Foundation Level", "SonarQube", "Postman", "Spira", "Jira", "Confluence", "Git"] },
];

export const languages = [
  { name: "Französisch", level: "Muttersprache" },
  { name: "Deutsch", level: "C2" },
  { name: "Englisch", level: "B2" },
];

export const projects: Project[] = [
  {
    title: "Agentic-RAG-Plattform (serverless auf AWS)",
    period: "aktuell",
    summary:
      "Production-Ready RAG-System, das Fragen zu hochgeladenen Dokumenten belegt und mit Quellenangaben beantwortet. Betrieb serverless auf AWS (Lambda, Bedrock, CloudFront), Infrastruktur mit Terraform, Deployment per GitHub Actions.",
    note: "Der Link führt zur API-Dokumentation (Swagger-UI) der Live-Demo. Dort können die Endpunkte /rag/upload und /rag/chat ausprobiert werden. Uploads sind auf 5 MB begrenzt. Das Projekt lief vorher auf Render und wurde auf AWS migriert.",
    highlights: [
      "Mehrstufige RAG-Workflows mit LangChain (Loading, Chunking, Embeddings, Vector Stores, Retriever, LLM) und LangGraph für kontrollierbare, zustandsbasierte Abläufe.",
      "Systematische Behandlung zentraler RAG Failure Modes:",
      "> Bad Chunking: bessere Kontextqualität durch Semantic Chunking mit Overlap und recursive Fallback.",
      "> Retrieval Noise: Relevanz-Grading der abgerufenen Dokumente und Query-Rewriting.",
      "> Context Overflow: gezielte Kontextselektion statt Überladung des LLM.",
      "> Hallucination: belegte Antworten durch constrained Prompts, Grounding und Quellenangaben.",
      "Modelle über AWS Bedrock: Embeddings mit Amazon Titan Text Embeddings V2 (1024-dim), Chat-Generierung mit Amazon Nova Lite (EU-Inference-Profile). Lokale ML-Modelle entfallen, die Out-of-Memory-Probleme beim Deployment sind gelöst.",
      "Vektordatenbank mit PostgreSQL/pgvector auf Supabase und HNSW-Index für schnelle Ähnlichkeitssuche bei großen Datenmengen.",
      "Speicherschonende Ingestion-Pipeline (Streaming, Batch, resume-fähiges Fortschritts-Tracking) für Korpora im Gigabyte-Bereich (Tausende PDFs) bei konstantem Speicherverbrauch.",
      "Live-Demo mit sitzungsbasiertem Upload (/rag/upload) und Retrieval-Test (/rag/chat); nach 10 Minuten werden Vektoren und Dateien automatisch und sitzungsisoliert gelöscht (DSGVO-freundlich).",
      "Migration von Render auf AWS: FastAPI als Container-Image in Lambda (Lambda Web Adapter, Response-Streaming für die OpenAI-kompatiblen SSE-Endpunkte) hinter CloudFront; Swagger-UI aus privatem S3-Bucket (Origin Access Control).",
      "Infrastruktur als Code mit Terraform (ECR, Lambda, IAM mit Least Privilege, S3, CloudFront, CloudWatch) und CI/CD mit GitHub Actions per OIDC ohne gespeicherte AWS-Schlüssel; die Lambda akzeptiert nur Anfragen mit geheimem CloudFront-Header.",
      "OpenAI-kompatible API (inkl. Streaming) mit OpenWebUI via Docker als Oberfläche; Observability mit LangSmith (Tracing von LLM-Aufrufen, Retrieval-Schritten und Pipelines).",
    ],
    tech: ["AWS Lambda", "AWS Bedrock", "CloudFront", "S3", "ECR", "Terraform", "GitHub Actions", "FastAPI", "PostgreSQL", "pgvector", "Supabase", "LangChain", "LangGraph", "LangSmith", "Docker"],
    link: { label: "Live-Demo (Swagger-UI)", href: "https://dwrf6oj77wl0l.cloudfront.net/" },
  },
  {
    title: "Dieses Portfolio mit KI-Assistent",
    period: "11/2026",
    summary:
      "Persönliches Portfolio mit eingebautem KI-Chatbot, der Fragen zu Werdegang, Skills und Projekten beantwortet.",
    highlights: [
      "Next.js 16 mit Tailwind CSS als statischer Export, ausgeliefert über Amazon S3 und CloudFront; Antworten des Chatbots werden live per Streaming über das Vercel AI SDK ausgeliefert.",
      "Chat-Backend als AWS Lambda mit Response-Streaming hinter CloudFront; Sprachmodell über AWS Bedrock (Amazon Nova Lite, EU-Inference-Profile). Zugriff nur serverseitig über die IAM-Rolle der Lambda, es gibt keine Schlüssel im Browser oder im Frontend.",
      "Infrastruktur komplett als Code mit Terraform; CI/CD mit GitHub Actions und OIDC-Anmeldung bei AWS ohne gespeicherte Zugangsdaten (Build, Upload nach S3, Cache-Invalidierung, Lambda-Update).",
      "Antworten stützen sich ausschließlich auf die gepflegten Profildaten (Grounding im System-Prompt) und lehnen fremde Themen sowie Prompt-Injection ab.",
      "Absicherung: Rate-Limit pro IP, begrenzte Nachrichtenlänge und Ausgabelänge, Eingabevalidierung; private Daten sind bewusst nicht Teil der Wissensbasis.",
      "IAM-Zugriff mit minimalen Rechten (nur Invoke auf ein einzelnes Modell).",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel AI SDK", "AWS Bedrock", "AWS Lambda", "S3", "CloudFront", "Terraform", "GitHub Actions", "AWS IAM"],
    link: { label: "portfolio", href: "https://dgvo4eg0px3w2.cloudfront.net/" },
    note: "Das ist genau die Seite, auf der der Besucher gerade ist. Der Chatbot selbst ist der KI-Assistent dieses Portfolios.",
  },
  {
    title: "Affiliate-E-Commerce-Plattform sale-ease",
    period: "02/2024 – 05/2026",
    summary: "Skalierbare E-Commerce-Plattform mit serverloser AWS-Architektur.",
    highlights: [
      "Angular-Frontend und Spring-Boot-Backend; REST-APIs auf AWS Lambda mit API Gateway, DynamoDB und SES.",
      "Benutzerverwaltung und JWT-Authentifizierung mit AWS Cognito.",
      "Gesamte Infrastruktur mit Terraform und AWS SAM; CI/CD mit GitLab und CodePipeline.",
      "Multi-Environment-Deployments (dev, test, prod), Custom Domain mit ACM-Zertifikat, HTTPS und Route53.",
    ],
    tech: ["Angular", "Spring Boot", "AWS Lambda", "DynamoDB", "Cognito", "Terraform", "GitLab CI"],
    link: { label: "Live-Demo (www.sale-ease.de)", href: "https://www.sale-ease.de" },
  },
  {
    title: "SoccerTeamTalk (Frontend & Microservice-Backend)",
    period: "03/2023 – 07/2025",
    summary: "Angular-SPA und containerisierte Microservice-Plattform zur Verwaltung von Teams, Spielern und Transfers.",
    highlights: [
      "Angular 18+ mit Standalone Components, Lazy Loading, HTTP-Interceptors (JWT, Error Handling) und RxJS.",
      "Spring Boot (Java 21) mit MongoDB, Betrieb auf Kubernetes (Helm, Ingress, MetalLB, Probes, StatefulSets).",
      "GitOps mit ArgoCD auf Amazon EKS, zusätzlich Amazon ECS (Fargate); Multi-Stage-Docker-Builds mit Nginx.",
      "CI/CD mit GitLab, Monitoring mit Prometheus und Grafana, Security mit CSP und XSS/CSRF-Schutz.",
    ],
    tech: ["Angular", "Spring Boot", "MongoDB", "Kubernetes", "Helm", "ArgoCD", "EKS", "Prometheus", "Grafana"],
  },
  {
    title: "Webplattform ENAC e.V.",
    period: "07/2025 – heute",
    summary: "Moderne, responsive Webplattform für einen Verein, gehostet auf AWS.",
    highlights: [
      "Angular- und TypeScript-SPA mit komponentenbasierter Architektur.",
      "Hosting auf AWS S3 mit CloudFront; Infrastruktur per Terraform (Staging und Production mit getrenntem State).",
      "Canary-Deployments für Zero-Downtime, HTTPS, Domain-Routing mit Route53 und IAM.",
      "CI/CD-Pipeline mit GitLab CI.",
    ],
    tech: ["Angular", "TypeScript", "AWS S3", "CloudFront", "Terraform", "GitLab CI"],
  },
  {
    title: "Selenium-Testautomatisierung",
    period: "08/2023 – 06/2025",
    summary: "Automatisierte Webtests mit paralleler Ausführung.",
    highlights: [
      "Selenium WebDriver und Remote WebDriver, Selenium Hub in Docker für parallele Läufe in mehreren Browsern.",
      "Datengetriebene Tests mit Excel-, CSV- und TXT-Dateien; Ausführung in Jenkins.",
    ],
    tech: ["Selenium", "Docker", "Jenkins", "Java"],
  },
  {
    title: "Bachelorarbeit: Anonyme, terminbezogene Kommunikation",
    period: "08/2021 – 02/2022",
    summary: "Fullstack-Webanwendung für anonyme, terminbezogene Kommunikation.",
    highlights: [
      "Backend mit Spring Boot und MySQL, Frontend mit React.js (Hooks), Material-UI und Bootstrap.",
      "REST-Schnittstelle zwischen Frontend und Backend; Fokus auf Benutzerfreundlichkeit und Datensicherheit.",
    ],
    tech: ["Spring Boot", "MySQL", "React", "Material-UI"],
  },
];

export const experience: Job[] = [
  {
    role: "IT-Consultant",
    company: "CP Erfolgspartner AG",
    location: "Köln",
    period: "01/2023 – heute",
    points: [
      "Projekt SkillDB (04/2023 – 07/2025): Projektmanagement-Tool mit Spring Boot, Hibernate (JPA), MySQL, Angular (RxJS, NGX-Translate, Bootstrap 4), Linux-Deployment und GitLab-CI/CD.",
      "Interne KI-Plattform (04/2025 – heute): Stabilisierung der LLM-Baseline gpt-oss:120b in Ollama und OpenWebUI, Black-Box-Smoke-Tests nach neuen Ollama-Releases.",
      "Konzeption und Integration der RheinInsights Retrieval-Suite (RAG) mit Elasticsearch, Ingestion- und Retrieval-Pipelines sowie Test- und Vergleichsszenarien zur Bewertung des RAG-Einflusses.",
      "Weiterentwicklung einer automatisierten PowerPoint-Generierung mit Python.",
      "Einsatz bei der Landwirtschaftlichen Rentenbank, Frankfurt (11/2023 – 04/2025): Einführung SAP Geschäftspartner (S/4HANA) als IT-Tester über den gesamten Testlebenszyklus; Migration von ca. 130.000 Geschäftspartnern; Integrationen über SOAP, IBM MQ und FTP; Testdokumentation in Spira.",
      "Weiteres Projekt: Code-Review und Qualitätssicherung in Java-Anwendungen (FinanzInformatik).",
    ],
  },
  {
    role: "Softwareentwickler",
    company: "Accenture",
    location: "Kaiserslautern",
    period: "05/2022 – 10/2022",
    points: [
      "Überwachung von Betriebsdashboards zur Früherkennung von Fehler- und Warnzuständen.",
      "Softwareanpassungen nach Compliance- und Sicherheitsanforderungen (OWASP, SonarQube).",
      "Pflege von Maven-Dependencies in einer Java-Microservice-Architektur; kleinere Erweiterungen mit Java und Spring, abgesichert durch Unit-Tests.",
      "Datenanalysen und Performance-Auswertungen mit MongoDB.",
    ],
  },
];

export const education = [
  { title: "Medizinische Informatik (Bachelor)", place: "Fachhochschule Dortmund", period: "03/2016 – 02/2022" },
  { title: "Abitur", place: "Jaunde, Kamerun", period: "09/2007 – 12/2014" },
  { title: "ISTQB Foundation Level", place: "Zertifikat", period: "" },
];

/** Faktenbasis für den Chatbot (nur öffentliche Angaben). */
export function buildKnowledge(): string {
  const lines: string[] = [];
  lines.push(`# ${profile.name}`);
  lines.push(`Rolle: ${profile.headline}`);
  lines.push(`Standort: ${profile.location}`);
  lines.push(`Kontakt: E-Mail ${profile.email}, GitHub ${profile.github}, LinkedIn ${profile.linkedin}`);
  lines.push(`Verfügbarkeit: ${profile.availability}. Einsatzgebiet: ${profile.region} (Standort: Wuppertal).`);
  lines.push(`Kennzahlen: ${stats.map((s) => `${s.value} ${s.label}`).join("; ")}`);
  lines.push(`\n## Über mich\n${profile.about}`);
  lines.push(`\n## Sprachen\n${languages.map((l) => `${l.name} (${l.level})`).join(", ")}`);
  lines.push(`\n## Skills`);
  for (const s of skills) lines.push(`- ${s.group}: ${s.items.join(", ")}`);
  lines.push(`\n## Berufserfahrung`);
  for (const j of experience) {
    lines.push(`### ${j.role}, ${j.company}${j.location ? ` (${j.location})` : ""}, ${j.period}`);
    for (const p of j.points) lines.push(`- ${p}`);
  }
  lines.push(`\n## Projekte`);
  for (const p of projects) {
    lines.push(`### ${p.title} (${p.period})`);
    lines.push(p.summary);
    for (const h of p.highlights) lines.push(h.startsWith("> ") ? `  - ${h.slice(2)}` : `- ${h}`);
    lines.push(`Technologien: ${p.tech.join(", ")}`);
    if (p.note) lines.push(`Hinweis: ${p.note}`);
    if (p.link) lines.push(`Live-Demo / Link zum Projekt "${p.title}": ${p.link.href}`);
  }
  lines.push(`\n## Ausbildung & Zertifikate`);
  for (const e of education) lines.push(`- ${e.title}, ${e.place}${e.period ? `, ${e.period}` : ""}`);
  return lines.join("\n");
}
