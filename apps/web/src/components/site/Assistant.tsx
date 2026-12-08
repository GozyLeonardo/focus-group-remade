"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

type Msg = { role: "user" | "model"; text: string };

const WELCOME =
  "Hello — I'm the Focus Group assistant. Ask me about what we do, our businesses, or how to get in touch.";

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, busy]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setError(null);
    const next: Msg[] = [...messages, { role: "user", text }];
    setMessages(next);
    setBusy(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.slice(-10).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        setError(data.error ?? "Something went wrong. Please try again.");
      } else {
        setMessages((prev) => [...prev, { role: "model", text: data.reply! }]);
      }
    } catch {
      setError("The assistant is unavailable right now. Please try again shortly.");
    } finally {
      setBusy(false);
    }
  }, [input, messages, busy]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send();
    }
  };

  return (
    <>
      {open && (
        <div
          className="fixed bottom-24 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-divider bg-white shadow-2xl"
          role="dialog"
          aria-label="Focus Group assistant"
        >
          <div className="flex items-center justify-between bg-deep px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles size={16} strokeWidth={1.7} aria-hidden="true" />
              <span className="t-body-sm font-semibold">Focus Group assistant</span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-md p-1 text-white/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
            >
              <X size={18} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </div>

          <div ref={scrollRef} className="flex max-h-[60vh] flex-col gap-3 overflow-y-auto p-4">
            <div className="w-fit max-w-[85%] rounded-xl rounded-tl-sm bg-light px-3 py-2 t-body-sm text-slate">
              {WELCOME}
            </div>
            {messages.map((m, i) => (
              <div
                key={i}
                className={`w-fit max-w-[85%] rounded-xl px-3 py-2 t-body-sm ${
                  m.role === "user"
                    ? "self-end rounded-tr-sm bg-teal text-white"
                    : "self-start rounded-tl-sm bg-light text-slate"
                }`}
              >
                {m.text}
              </div>
            ))}
            {busy && (
              <div className="w-fit rounded-xl rounded-tl-sm bg-light px-3 py-2 t-body-sm text-slate">
                Thinking…
              </div>
            )}
            {error && (
              <div className="w-full rounded-xl bg-red-50 px-3 py-2 t-body-sm text-red-700">
                {error}
              </div>
            )}
          </div>

          <form
            className="flex items-center gap-2 border-t border-divider p-3"
            onSubmit={(e) => {
              e.preventDefault();
              void send();
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Ask about Focus Group…"
              aria-label="Message"
              maxLength={2000}
              className="min-w-0 flex-1 rounded-lg border border-divider px-3 py-2 t-body-sm text-navy placeholder:text-slate focus:border-teal focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="rounded-lg bg-teal p-2 text-white transition-colors hover:bg-teal/90 disabled:opacity-40"
            >
              <Send size={16} strokeWidth={1.7} aria-hidden="true" />
            </button>
          </form>

          <p className="px-4 pb-3 t-meta text-slate">
            This assistant answers from Focus Group&rsquo;s published information and cannot
            make commitments on the company&rsquo;s behalf.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close assistant" : "Open assistant"}
        className="fixed bottom-6 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-deep text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
      >
        {open ? (
          <X size={22} strokeWidth={1.7} aria-hidden="true" />
        ) : (
          <MessageSquare size={22} strokeWidth={1.7} aria-hidden="true" />
        )}
      </button>
    </>
  );
}
