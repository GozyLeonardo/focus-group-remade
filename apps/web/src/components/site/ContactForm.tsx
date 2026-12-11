"use client";

import { useState } from "react";

const CATEGORIES = ["General", "Project", "Partnership", "Support", "Product"];

export function ContactForm({ initialCategory = "General" }: { initialCategory?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [fallback, setFallback] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("busy");
    setError("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, category, message, consent }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; fallback?: string };
      if (res.ok && data.ok) {
        setStatus("done");
      } else {
        setStatus("error");
        setError(data.error ?? "Something went wrong. Please try again.");
        setFallback(data.fallback ?? "");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-[14px] border border-divider bg-light p-8" role="status">
        <h3 className="t-h5 text-navy">Thank you, {name.split(" ")[0]}.</h3>
        <p className="t-body-sm text-slate mt-2">
          Your enquiry has been received. A member of the team will respond to
          {` ${email} `} within one business day.
        </p>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-divider bg-white px-3 py-2.5 t-body-sm text-navy placeholder:text-slate focus:border-teal focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="t-meta text-slate">
            Full name <span className="text-red-600">*</span>
          </label>
          <input id="cf-name" value={name} onChange={(e) => setName(e.target.value)} required className={inputCls} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="cf-email" className="t-meta text-slate">
            Work email <span className="text-red-600">*</span>
          </label>
          <input id="cf-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputCls} placeholder="name@company.com" />
        </div>
      </div>

      <div>
        <label htmlFor="cf-category" className="t-meta text-slate">
          Enquiry type <span className="text-red-600">*</span>
        </label>
        <select id="cf-category" value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cf-message" className="t-meta text-slate">
          How can we help?
        </label>
        <textarea id="cf-message" value={message} onChange={(e) => setMessage(e.target.value)} rows={4} maxLength={2000} className={inputCls} placeholder="Tell us about your requirement…" />
      </div>

      <label className="flex items-start gap-2.5 t-body-sm text-slate">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-teal" />
        I agree to be contacted about this enquiry and understand Focus Group will handle my details in line with its privacy notice. <span className="text-red-600">*</span>
      </label>

      {status === "error" && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3" role="alert">
          <p className="t-body-sm text-red-800">{error}</p>
          {fallback && (
            <a
              href={fallback}
              className="mt-2 inline-flex min-h-[40px] items-center t-body-sm font-semibold text-navy underline underline-offset-4 hover:text-teal"
            >
              Send this enquiry by email instead
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "busy"}
        className="w-fit rounded-lg bg-teal px-6 py-2.5 t-body-sm font-semibold text-white transition-colors hover:bg-teal/90 disabled:opacity-50"
      >
        {status === "busy" ? "Sending…" : "Submit enquiry"}
      </button>
    </form>
  );
}
