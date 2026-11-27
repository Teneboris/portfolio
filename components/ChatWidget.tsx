"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OPEN_CHAT_EVENT } from "@/lib/chat-events";

const SUGGESTIONS = [
  "Ab wann ist Boris verfügbar?",
  "Passt Boris zu einer Stelle als DevOps-Ingenieur?",
  "Welche Projekte zeigen seine KI-Erfahrung?",
  "Welche Erfahrung hat er mit AWS?",
];



const MAX_INPUT = 600;

function SparkleIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 2l1.9 5.6a3 3 0 0 0 1.9 1.9L21.4 11.4a.7.7 0 0 1 0 1.3l-5.6 1.9a3 3 0 0 0-1.9 1.9L12 22l-1.9-5.6a3 3 0 0 0-1.9-1.9L2.6 12.7a.7.7 0 0 1 0-1.3l5.6-1.9a3 3 0 0 0 1.9-1.9L12 2z" />
      <path d="M19 2l.7 2.1a1.5 1.5 0 0 0 .9.9L22.7 6a.4.4 0 0 1 0 .8l-2.1.7a1.5 1.5 0 0 0-.9.9L19 10.5l-.7-2.1a1.5 1.5 0 0 0-.9-.9l-2.1-.7a.4.4 0 0 1 0-.8l2.1-.7a1.5 1.5 0 0 0 .9-.9L19 2z" opacity=".7" />
    </svg>
  );
}

// Erkennt [Text](https://…), **fett** und nackte http(s)-URLs.
const TOKEN_RE =
  /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?'"])/g;

const LINK_CLASS =
  "break-all font-medium text-emerald-300 underline underline-offset-2 hover:text-emerald-200";

/**
 * Stellt einfache Formatierung dar (Links und Fettdruck).
 * Rendert ausschließlich React-Elemente und nur http(s)-Links, nie rohes HTML.
 */
function RichText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(TOKEN_RE)) {
    const start = m.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    if (m[2]) {
      nodes.push(
        <a key={key++} href={m[2]} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
          {m[1]}
        </a>,
      );
    } else if (m[3]) {
      nodes.push(<strong key={key++}>{m[3]}</strong>);
    } else {
      nodes.push(
        <a key={key++} href={m[4]} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
          {m[4]}
        </a>,
      );
    }
    last = start + m[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, stop, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status, open]);

  // Erlaubt anderen Stellen der Seite (z. B. dem Hero-Button), den Chat zu öffnen.
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener(OPEN_CHAT_EVENT, openChat);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, openChat);
  }, []);

  function submit(text: string) {
    const value = text.trim();
    if (!value || busy) return;
    sendMessage({ text: value });
    setInput("");
  }

  return (
    <>
      {/* Runder Start-Button */}
      {!open && (
        <div className="group fixed bottom-6 right-6 z-50 flex items-center gap-3">
          <span className="pointer-events-none translate-x-2 whitespace-nowrap rounded-full border border-emerald-700/60 bg-[#071a12]/95 px-4 py-2 text-sm font-medium text-emerald-100 opacity-0 shadow-lg transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100">
            Frag meinen KI-Assistenten
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Chat mit dem KI-Assistenten öffnen"
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-300 via-emerald-500 to-teal-600 text-emerald-950 shadow-xl shadow-emerald-900/50 transition duration-200 hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300/60"
          >
            <span className="absolute inset-0 -z-10 rounded-full bg-emerald-400/50 motion-safe:animate-ping" aria-hidden />
            <SparkleIcon />
          </button>
        </div>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="KI-Assistent"
          className="chat-pop fixed bottom-6 right-6 z-50 flex h-[34rem] max-h-[calc(100vh-3rem)] w-[23rem] max-w-[calc(100vw-3rem)] flex-col overflow-hidden rounded-3xl border border-emerald-700/50 bg-[#071a12]/95 shadow-2xl shadow-black/60 backdrop-blur"
        >
          <header className="flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3.5 text-white">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 ring-2 ring-white/30">
              <SparkleIcon className="h-5 w-5" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-emerald-700 bg-emerald-300" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-tight">KI-Assistent</p>
              <p className="truncate text-xs text-emerald-100">Fragen zu Borisʼ Profil & Projekten</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-lg leading-none transition hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="Chat schließen"
            >
              ×
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
            {messages.length === 0 && (
              <div className="space-y-3">
                <div className="max-w-[90%] rounded-2xl rounded-tl-md bg-emerald-900/40 px-3.5 py-2.5 text-emerald-50">
                  Hallo! 👋 Ich beantworte gern Fragen zu Borisʼ Erfahrung, Skills und Projekten.
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => submit(s)}
                      className="rounded-full border border-emerald-700/60 px-3.5 py-1.5 text-left text-xs text-emerald-100 transition hover:border-emerald-400 hover:bg-emerald-500/15"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => (
              <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    "max-w-[85%] whitespace-pre-wrap px-3.5 py-2.5 " +
                    (m.role === "user"
                      ? "rounded-2xl rounded-br-md bg-gradient-to-br from-emerald-500 to-teal-600 text-white"
                      : "rounded-2xl rounded-tl-md bg-emerald-900/40 text-emerald-50")
                  }
                >
                  {m.parts.map((part, i) => (part.type === "text" ? <RichText key={i} text={part.text} /> : null))}
                </div>
              </div>
            ))}

            {status === "submitted" && (
              <div className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-md bg-emerald-900/40 px-4 py-3" aria-live="polite" aria-label="Der Assistent schreibt">
                {[0, 150, 300].map((d) => (
                  <span
                    key={d}
                    className="h-2 w-2 rounded-full bg-emerald-300 motion-safe:animate-bounce"
                    style={{ animationDelay: `${d}ms` }}
                  />
                ))}
              </div>
            )}

            {error && (
              <p className="rounded-2xl bg-red-950/60 px-3.5 py-2.5 text-xs text-red-200" role="alert">
                Das hat leider nicht geklappt. Bitte versuche es später erneut oder schreibe eine E-Mail.
              </p>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
            className="flex items-center gap-2 border-t border-emerald-900 p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={MAX_INPUT}
              placeholder="Deine Frage …"
              aria-label="Nachricht"
              className="min-w-0 flex-1 rounded-full border border-emerald-800 bg-emerald-950/60 px-4 py-2.5 text-sm text-emerald-50 outline-none placeholder:text-emerald-200/40 focus:border-emerald-400"
            />
            {busy ? (
              <button
                type="button"
                onClick={() => stop()}
                aria-label="Antwort stoppen"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-700 text-emerald-100 transition hover:bg-emerald-900"
              >
                <span className="h-3 w-3 rounded-sm bg-current" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Senden"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-emerald-950 transition hover:bg-emerald-400 disabled:opacity-40"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            )}
          </form>
          <p className="px-4 pb-2.5 text-center text-[10px] leading-snug text-emerald-200/50">
            KI-generierte Antworten können Fehler enthalten. Bitte keine persönlichen Daten eingeben. Nachrichten
            werden zur Beantwortung an AWS Bedrock (EU) übermittelt.{" "}
            <Link href="/datenschutz" className="underline hover:text-emerald-200">
              Datenschutz
            </Link>
          </p>
        </section>
      )}
    </>
  );
}
