"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bot, X, Send, Sparkles, Maximize2, Minimize2 } from "lucide-react";

type Msg = { role: "user" | "model"; text: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [captured, setCaptured] = useState(false);
  const [captureError, setCaptureError] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, busy, captured]);

  const startConversation = () => {
    const n = name.trim();
    const e = email.trim().toLowerCase();
    if (n.length < 2) {
      setCaptureError("Please enter your name.");
      return;
    }
    if (!EMAIL_RE.test(e)) {
      setCaptureError("Please enter a valid email address.");
      return;
    }
    if (!consent) {
      setCaptureError("Please confirm you agree to us using your details to respond.");
      return;
    }
    setCaptureError("");
    setCaptured(true);
    setMessages([{ role: "model", text: `Hello, ${n.split(" ")[0]}. How can I help you today?` }]);
  };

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
          name,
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
  }, [input, messages, busy, name]);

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
          className={`fixed z-50 flex flex-col overflow-hidden border border-divider bg-white shadow-2xl ${
            expanded
              ? "inset-0 h-full w-full rounded-none"
              : "bottom-24 right-4 w-[calc(100vw-2rem)] max-w-sm rounded-2xl"
          }`}
          role="dialog"
          aria-label="Focus Group assistant"
          aria-modal={expanded || undefined}
        >
          <div className="flex items-center justify-between bg-deep px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles size={16} strokeWidth={1.7} aria-hidden="true" />
              <span className="t-body-sm font-semibold">Focus Group assistant</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-label={expanded ? "Restore assistant window" : "Expand assistant to full screen"}
                aria-pressed={expanded}
                className="rounded-md p-1.5 text-white/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                {expanded ? (
                  <Minimize2 size={17} strokeWidth={1.7} aria-hidden="true" />
                ) : (
                  <Maximize2 size={17} strokeWidth={1.7} aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="rounded-md p-1.5 text-white/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                <X size={18} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>

          {captured ? (
            <>
              <div
                ref={scrollRef}
                className={`flex flex-col gap-3 overflow-y-auto p-4 ${expanded ? "flex-1" : "max-h-[60vh]"}`}
              >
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
            </>
          ) : (
            <div className="flex flex-col gap-3 p-5">
              <div>
                <label htmlFor="as-name" className="t-meta text-slate">Name <span className="text-red-600">*</span></label>
                <input
                  id="as-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1 w-full rounded-lg border border-divider px-3 py-2 t-body-sm text-navy placeholder:text-slate focus:border-teal focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="as-email" className="t-meta text-slate">Email <span className="text-red-600">*</span></label>
                <input
                  id="as-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1 w-full rounded-lg border border-divider px-3 py-2 t-body-sm text-navy placeholder:text-slate focus:border-teal focus:outline-none"
                />
              </div>
              {captureError && <p className="t-body-sm text-red-700" role="alert">{captureError}</p>}
              <label className="flex items-start gap-2 t-meta text-slate">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-teal"
                  aria-describedby="as-consent-note"
                />
                <span>
                  I agree to Focus Group using my name and email to respond to this
                  conversation.
                </span>
              </label>
              <button
                type="button"
                onClick={startConversation}
                className="mt-1 w-full rounded-lg bg-teal px-4 py-2.5 t-body-sm font-semibold text-white transition-colors hover:bg-teal/90"
              >
                Start conversation
              </button>
              <p id="as-consent-note" className="t-meta text-slate">
                Your details are used only to personalise this chat and, if you ask us to,
                to follow up. They are not used for marketing. See our{" "}
                <a href="/contact" className="underline underline-offset-2 hover:text-navy">
                  contact page
                </a>{" "}
                for how to ask us to delete them.
              </p>
            </div>
          )}

          <p className="px-4 pb-3 t-meta text-slate">
            This assistant answers from Focus Group&rsquo;s published information and cannot
            make commitments on the company&rsquo;s behalf.
          </p>
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close assistant" : "Open assistant"}
        aria-expanded={open}
        className="fixed bottom-6 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-teal via-teal to-brand-green text-white shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
      >
        {open ? (
          <X size={22} strokeWidth={1.7} aria-hidden="true" />
        ) : (
          <Bot size={24} strokeWidth={1.7} aria-hidden="true" />
        )}
      </button>
    </>
  );
}
