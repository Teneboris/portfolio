/**
 * Rauchtest für die gebündelte Lambda (backend/dist/index.mjs) ohne AWS-Deployment.
 * Simuliert die Lambda-Streaming-Laufzeit und ruft den Handler mit einem Function-URL-Event auf.
 * Aufruf: npm run build:lambda && node --env-file=.env scripts/smoke-lambda.mjs
 * Ohne AWS-Zugangsdaten in der Umgebung wird nur die Zugriffsprüfung getestet.
 */
import { Writable } from "node:stream";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const SECRET = "test-secret-123";
process.env.ORIGIN_VERIFY_SECRET = SECRET;

// Minimale Nachbildung der Lambda-Laufzeit-API.
globalThis.awslambda = {
  streamifyResponse: (fn) => fn,
  HttpResponseStream: {
    from(writable, meta) {
      writable.meta = meta;
      return writable;
    },
  },
};

const { handler } = await import(pathToFileURL(resolve("backend/dist/index.mjs")).href);

async function invoke({ secret, body, method = "POST" }) {
  const chunks = [];
  const stream = new Writable({
    write(chunk, _enc, cb) {
      chunks.push(Buffer.from(chunk));
      cb();
    },
  });
  const event = {
    version: "2.0",
    rawPath: "/api/chat",
    rawQueryString: "",
    headers: {
      host: "example.lambda-url.eu-central-1.on.aws",
      "content-type": "application/json",
      "cloudfront-viewer-address": "203.0.113.7:50000",
      ...(secret ? { "x-origin-verify": secret } : {}),
    },
    requestContext: { http: { method } },
    body: body ? JSON.stringify(body) : undefined,
    isBase64Encoded: false,
  };
  await handler(event, stream, {});
  return { status: stream.meta?.statusCode, text: Buffer.concat(chunks).toString("utf8") };
}

const msg = (text) => ({ messages: [{ id: "1", role: "user", parts: [{ type: "text", text }] }] });
let failed = false;
const check = (name, ok, extra = "") => {
  console.log(`${ok ? "OK    " : "FEHLER"} ${name}${extra ? ` (${extra})` : ""}`);
  if (!ok) failed = true;
};

let r = await invoke({ secret: undefined, body: msg("hi") });
check("ohne Origin-Geheimnis -> 403", r.status === 403, `Status ${r.status}`);

r = await invoke({ secret: "falsch", body: msg("hi") });
check("falsches Geheimnis -> 403", r.status === 403, `Status ${r.status}`);

r = await invoke({ secret: SECRET, body: { messages: [] } });
check("leere Nachrichten -> 400", r.status === 400, `Status ${r.status}`);

r = await invoke({ secret: SECRET, method: "GET" });
check("GET -> 405", r.status === 405, `Status ${r.status}`);

if (process.env.AWS_ACCESS_KEY_ID || process.env.AWS_BEARER_TOKEN_BEDROCK) {
  r = await invoke({ secret: SECRET, body: msg("Ab wann ist Boris verfügbar?") });
  const answer = r.text
    .split("\n")
    .filter((l) => l.startsWith('data: {"type":"text-delta"'))
    .map((l) => JSON.parse(l.slice(6)).delta)
    .join("");
  check("Chat über Bedrock -> 200 mit Antwort", r.status === 200 && answer.length > 0, `Status ${r.status}`);
  console.log(`Antwort: ${answer || r.text.slice(0, 300)}`);
} else {
  console.log("Hinweis: Keine AWS-Zugangsdaten gesetzt, Bedrock-Test übersprungen.");
}

process.exit(failed ? 1 : 0);
