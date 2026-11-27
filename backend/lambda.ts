/**
 * AWS Lambda Function URL mit Response-Streaming (invoke mode RESPONSE_STREAM).
 * Wird von CloudFront unter /api/* angesprochen.
 */
import type { LambdaFunctionURLEvent } from "aws-lambda";
import { timingSafeEqual } from "node:crypto";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import type { ReadableStream as NodeWebStream } from "node:stream/web";
import { handleChat } from "./chat-core";

const ORIGIN_VERIFY = process.env.ORIGIN_VERIFY_SECRET ?? "";

/** Vergleicht das von CloudFront gesetzte Geheimnis in konstanter Zeit. */
function originAllowed(provided: string | undefined): boolean {
  if (!ORIGIN_VERIFY) return false; // ohne konfiguriertes Geheimnis wird nichts ausgeliefert
  if (!provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(ORIGIN_VERIFY);
  return a.length === b.length && timingSafeEqual(a, b);
}

function toRequest(event: LambdaFunctionURLEvent): Request {
  const headers = new Headers();
  for (const [k, v] of Object.entries(event.headers ?? {})) {
    if (v !== undefined) headers.set(k, v);
  }
  const method = event.requestContext.http.method;
  const host = event.headers?.host ?? "lambda.invalid";
  const url = `https://${host}${event.rawPath}${event.rawQueryString ? `?${event.rawQueryString}` : ""}`;
  const hasBody = method !== "GET" && method !== "HEAD" && event.body !== undefined;
  const body = hasBody ? (event.isBase64Encoded ? Buffer.from(event.body!, "base64") : event.body) : undefined;
  return new Request(url, { method, headers, body });
}

export const handler = awslambda.streamifyResponse(async (event: LambdaFunctionURLEvent, responseStream) => {
  let response: Response;

  if (!originAllowed(event.headers?.["x-origin-verify"])) {
    // Direkter Aufruf der Function URL an CloudFront vorbei: ablehnen.
    response = new Response(JSON.stringify({ error: "Forbidden" }), {
      status: 403,
      headers: { "content-type": "application/json" },
    });
  } else {
    try {
      response = await handleChat(toRequest(event));
    } catch (error) {
      console.error("Unerwarteter Fehler:", error);
      response = new Response(JSON.stringify({ error: "Interner Fehler." }), {
        status: 500,
        headers: { "content-type": "application/json" },
      });
    }
  }

  const headers: Record<string, string> = {};
  response.headers.forEach((value, key) => {
    headers[key] = value;
  });

  const out = awslambda.HttpResponseStream.from(responseStream, {
    statusCode: response.status,
    headers,
  });

  if (response.body) {
    await pipeline(Readable.fromWeb(response.body as unknown as NodeWebStream), out);
  } else {
    out.end();
  }
});
