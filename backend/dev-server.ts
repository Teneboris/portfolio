/**
 * Lokaler Server für die Chat-API (nur Entwicklung).
 * Start: npm run dev:api   (liest AWS-Zugangsdaten aus .env)
 * Next.js leitet im Dev-Modus /api/chat an diesen Server weiter (siehe next.config.ts).
 */
import { createServer } from "node:http";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { ReadableStream as NodeWebStream } from "node:stream/web";
import { handleChat } from "./chat-core";

const PORT = Number(process.env.DEV_API_PORT ?? 8787);

const server = createServer(async (req, res) => {
  try {
    if (!req.url?.startsWith("/api/chat")) {
      res.writeHead(404).end("Not found");
      return;
    }
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (typeof v === "string") headers.set(k, v);
    }
    const method = req.method ?? "GET";
    const body = method === "GET" || method === "HEAD" ? undefined : Buffer.concat(chunks);
    const response = await handleChat(new Request(`http://localhost:${PORT}${req.url}`, { method, headers, body }));

    res.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) {
      await pipeline(Readable.fromWeb(response.body as unknown as NodeWebStream), res);
    } else {
      res.end();
    }
  } catch (error) {
    console.error(error);
    if (!res.headersSent) res.writeHead(500, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "Interner Fehler." }));
  }
});

server.listen(PORT, () => console.log(`Chat-API (dev) auf http://localhost:${PORT}/api/chat`));
