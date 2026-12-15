"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageCircle, Send, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { brand } from "@/content/site";

const welcome =
  "Olá! Posso tirar dúvidas sobre análise de multas, recursos, prazos, documentos e contatos da Luca — só com o que está nesta página. O que você quer saber?";

export function ServiceChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);
  const { messages, sendMessage, status, error } = useChat({ transport });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, busy]);

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 md:right-6 md:bottom-6">
      {open && (
        <section
          aria-label="Chat de dúvidas sobre a Luca"
          className="flex h-[min(560px,70vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_24px_48px_-24px_rgb(56_73_89/0.35)]"
        >
          <header className="flex items-center justify-between bg-graphite px-4 py-3.5 text-white">
            <div>
              <p className="font-display text-base font-semibold">Dúvidas sobre a Luca</p>
              <p className="text-xs text-white/70">Respostas só com o conteúdo desta LP</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex size-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/15"
              aria-label="Fechar chat"
            >
              <X className="size-4" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-cream/60 px-4 py-4">
            <p className="rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-sm">
              {welcome}
            </p>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  message.role === "user"
                    ? "ml-auto rounded-tr-md bg-graphite text-white"
                    : "rounded-tl-md bg-white text-ink shadow-sm"
                }`}
              >
                {message.parts.map((part, i) =>
                  part.type === "text" ? <span key={i}>{part.text}</span> : null,
                )}
              </div>
            ))}
            {busy && (
              <p className="rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-sm text-muted shadow-sm">
                Digitando…
              </p>
            )}
            {error && (
              <p className="rounded-2xl border border-danger/20 bg-white px-3.5 py-2.5 text-sm text-danger">
                {error.message.includes("503") || error.message.toLowerCase().includes("token")
                  ? "O chat ainda não tem token configurado. Peça ao responsável para definir AI_GATEWAY_API_KEY."
                  : "Não foi possível responder agora. Tente de novo ou fale conosco."}
                <span className="mt-1 block text-muted">
                  {brand.email} · {brand.phone}
                </span>
              </p>
            )}
          </div>

          <form
            className="flex gap-2 border-t border-line bg-white p-3"
            onSubmit={(e) => {
              e.preventDefault();
              const text = input.trim();
              if (!text || busy) return;
              sendMessage({ text });
              setInput("");
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={busy}
              placeholder="Pergunte sobre serviços, preços…"
              className="min-w-0 flex-1 rounded-full border border-line bg-cream px-4 py-2.5 text-sm text-ink outline-none placeholder:text-muted focus:border-mist"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-graphite text-white transition-colors hover:bg-graphite-deep disabled:opacity-40"
              aria-label="Enviar mensagem"
            >
              <Send className="size-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-graphite px-5 py-3.5 text-sm font-semibold text-white shadow-float transition-colors hover:bg-graphite-deep"
        aria-expanded={open}
        aria-controls={undefined}
      >
        <MessageCircle className="size-5 text-orange" />
        {open ? "Fechar" : "Tirar dúvidas"}
      </button>
    </div>
  );
}
