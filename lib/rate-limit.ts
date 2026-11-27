/**
 * Einfaches In-Memory-Rate-Limit (Fixed Window) pro IP.
 * Hinweis: Auf Serverless-Plattformen (z. B. Vercel) ist der Speicher pro Instanz getrennt.
 * Für strikte Limits später Upstash Redis o. Ä. verwenden.
 */
const WINDOW_MS = 10 * 60 * 1000; // 10 Minuten
const MAX_REQUESTS = 20;

const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();

  // Abgelaufene Einträge gelegentlich entfernen.
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
  }

  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, retryAfterSec: 0 };
  }
  entry.count += 1;
  if (entry.count > MAX_REQUESTS) {
    return { ok: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfterSec: 0 };
}
