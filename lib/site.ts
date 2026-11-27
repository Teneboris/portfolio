/**
 * Basis-URL der Seite für Metadaten, Sitemap und Open-Graph-Links.
 * Wird beim Bauen aus NEXT_PUBLIC_SITE_URL gelesen (in GitHub Actions: Variable SITE_URL,
 * z. B. https://d1234abcd.cloudfront.net oder später die eigene Domain).
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
