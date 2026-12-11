"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, UploadCloud } from "lucide-react";

type Config = {
  degreeRequired: boolean;
  degreeLabel: string;
  minExperienceYears: number;
  location: string | null;
  extra: { id: string; label: string }[];
};

type Criterion = { id: string; label: string; passed: boolean };

function YesNo({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: boolean | null;
  onChange: (v: boolean) => void;
}) {
  return (
    <fieldset className="mt-4">
      <legend className="t-body-sm font-semibold text-navy">{label}</legend>
      <div className="mt-2 flex gap-3">
        {[
          { v: true, t: "Yes" },
          { v: false, t: "No" },
        ].map((o) => (
          <label key={String(o.v)} className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-divider px-4 py-2 text-body-sm text-navy has-[:checked]:border-teal has-[:checked]:bg-teal/5">
            <input
              type="radio"
              name={id}
              value={String(o.v)}
              checked={value === o.v}
              onChange={() => onChange(o.v)}
              className="accent-teal"
            />
            {o.t}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function RecruitmentFlow({
  slug,
  vacancyTitle,
  fallback,
}: {
  slug: string;
  vacancyTitle: string;
  fallback: Config;
}) {
  const [config, setConfig] = useState<Config>(fallback);
  const [phase, setPhase] = useState<"screen" | "apply" | "fail" | "done">("screen");
  const [criteria, setCriteria] = useState<Criterion[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // answers
  const [degree, setDegree] = useState<boolean | null>(null);
  const [years, setYears] = useState("");
  const [locationOk, setLocationOk] = useState<boolean | null>(null);
  const [extra, setExtra] = useState<Record<string, boolean | null>>({});

  // application
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [consent, setConsent] = useState(false);
  const [cv, setCv] = useState<File | null>(null);
  const [refId, setRefId] = useState("");

  useEffect(() => {
    fetch(`/api/recruitment/config?slug=${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.config && setConfig(d.config))
      .catch(() => {});
  }, [slug]);

  const needsLocation = Boolean(config.location);
  const needsExperience = config.minExperienceYears > 0;
  const extraKeys = useMemo(() => config.extra.map((e) => e.id), [config.extra]);

  async function runScreen(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (config.degreeRequired && degree === null) return setError("Please answer the qualification question.");
    if (needsExperience && years.trim() === "") return setError("Please enter your years of experience.");
    if (needsLocation && locationOk === null) return setError("Please answer the location question.");
    for (const k of extraKeys) {
      if (extra[k] === null) return setError("Please answer all the requirements.");
    }
    setBusy(true);
    try {
      const res = await fetch("/api/recruitment/screen", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          slug,
          answers: {
            degree,
            experienceYears: Number(years) || 0,
            locationOk,
            extra: Object.fromEntries(extraKeys.map((k) => [k, extra[k] === true])),
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.error || "Something went wrong.");
      setCriteria(data.criteria);
      setPhase(data.eligible ? "apply" : "fail");
    } catch {
      setError("Could not reach the screening service. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function submitApplication(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!cv) return setError("Please attach your CV.");
    setBusy(true);
    try {
      const fd = new FormData();
      fd.set("slug", slug);
      fd.set("fullName", fullName);
      fd.set("email", email);
      fd.set("phone", phone);
      fd.set("location", location);
      fd.set("degree", String(degree === true));
      fd.set("experienceYears", String(Number(years) || 0));
      fd.set("locationOk", String(locationOk === true));
      fd.set("extra", JSON.stringify(Object.fromEntries(extraKeys.map((k) => [k, extra[k] === true]))));
      fd.set("consent", String(consent));
      if (cv) fd.set("cv", cv);

      const res = await fetch("/api/recruitment/apply", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) return setError(data.error || "We could not submit your application.");
      setRefId(data.id);
      setPhase("done");
    } catch {
      setError("Could not submit your application. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-[16px] border border-divider bg-white p-6 sm:p-8">
      {phase === "screen" && (
        <form onSubmit={runScreen} noValidate>
          <h3 className="t-h4 text-navy">Check your eligibility</h3>
          <p className="t-body-sm text-slate mt-2">
            Answer a few quick questions to confirm you meet the mandatory requirements for{" "}
            {vacancyTitle}. This takes less than a minute.
          </p>

          {config.degreeRequired && (
            <YesNo
              id="degree"
              label={`Do you hold the minimum qualification? (${config.degreeLabel})`}
              value={degree}
              onChange={setDegree}
            />
          )}

          {needsExperience && (
            <div className="mt-5">
              <label htmlFor="years" className="t-body-sm font-semibold text-navy">
                How many years of relevant experience do you have?
              </label>
              <input
                id="years"
                type="number"
                min={0}
                inputMode="numeric"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                className="mt-2 w-full max-w-[160px] rounded-lg border border-divider px-3 py-2.5 t-body-sm text-navy placeholder:text-slate focus:border-teal focus:outline-none"
                placeholder="e.g. 3"
              />
            </div>
          )}

          {needsLocation && (
            <YesNo
              id="location"
              label={`Are you available to work in ${config.location}?`}
              value={locationOk}
              onChange={setLocationOk}
            />
          )}

          {config.extra.map((e) => (
            <YesNo
              key={e.id}
              id={`extra-${e.id}`}
              label={e.label}
              value={extra[e.id] ?? null}
              onChange={(v) => setExtra((p) => ({ ...p, [e.id]: v }))}
            />
          ))}

          {error && (
            <p className="mt-4 flex items-start gap-2 t-body-sm text-red-600" role="alert">
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-6 py-2.5 font-semibold text-deep transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {busy && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
            Check eligibility
          </button>
        </form>
      )}

      {phase === "fail" && (
        <div role="status">
          <h3 className="t-h4 text-navy flex items-center gap-2">
            <AlertCircle size={20} className="text-slate" aria-hidden="true" />
            Thank you for your interest
          </h3>
          <p className="t-body text-slate mt-3">
            Based on the details you shared, you do not currently meet the mandatory requirements
            for this role.
          </p>
          <p className="t-body text-slate mt-3">
            We would be glad to hear from you again as your experience grows. Please check back
            later, or explore another role below.
          </p>
          <ul className="mt-5 space-y-2">
            {criteria.map((c) => (
              <li key={c.id} className="flex items-start gap-2 t-body-sm text-slate">
                {c.passed ? (
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                ) : (
                  <AlertCircle size={16} className="mt-0.5 shrink-0 text-slate" aria-hidden="true" />
                )}
                <span className={c.passed ? "" : "opacity-70"}>{c.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/careers" className="inline-flex min-h-[44px] items-center rounded-lg border border-navy px-5 py-2.5 t-body-sm font-semibold text-navy">
              View other roles
            </Link>
            <button
              type="button"
              onClick={() => setPhase("screen")}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-divider px-5 py-2.5 t-body-sm font-semibold text-navy"
            >
              Re-check
            </button>
          </div>
        </div>
      )}

      {phase === "apply" && (
        <form onSubmit={submitApplication} noValidate>
          <h3 className="t-h4 text-navy flex items-center gap-2">
            <CheckCircle2 size={20} className="text-teal" aria-hidden="true" />
            You meet the requirements
          </h3>
          <p className="t-body-sm text-slate mt-2">
            Complete your application for {vacancyTitle} and attach your CV.
          </p>

          <div className="mt-6 grid-12 gap-y-5">
            <label className="col-span-4 md:col-span-8 lg:col-span-6">
              <span className="t-body-sm font-semibold text-navy">Full name</span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-divider px-3 py-2.5 t-body-sm text-navy placeholder:text-slate focus:border-teal focus:outline-none"
                autoComplete="name"
              />
            </label>
            <label className="col-span-4 md:col-span-8 lg:col-span-6">
              <span className="t-body-sm font-semibold text-navy">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-divider px-3 py-2.5 t-body-sm text-navy placeholder:text-slate focus:border-teal focus:outline-none"
                autoComplete="email"
              />
            </label>
            <label className="col-span-4 md:col-span-8 lg:col-span-6">
              <span className="t-body-sm font-semibold text-navy">Phone (optional)</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-divider px-3 py-2.5 t-body-sm text-navy placeholder:text-slate focus:border-teal focus:outline-none"
                autoComplete="tel"
              />
            </label>
            <label className="col-span-4 md:col-span-8 lg:col-span-6">
              <span className="t-body-sm font-semibold text-navy">Current location</span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-divider px-3 py-2.5 t-body-sm text-navy placeholder:text-slate focus:border-teal focus:outline-none"
              />
            </label>
            <label className="col-span-4 md:col-span-8 lg:col-span-12">
              <span className="t-body-sm font-semibold text-navy">CV / résumé (PDF or Word, up to 5 MB)</span>
              <span className="mt-1.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-divider px-4 py-6 text-body-sm text-slate hover:border-teal">
                <UploadCloud size={18} aria-hidden="true" />
                {cv ? cv.name : "Choose a file"}
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => setCv(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
              </span>
            </label>
            <label className="col-span-4 md:col-span-8 lg:col-span-12 flex items-start gap-3">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-teal"
              />
              <span className="t-body-sm text-slate">
                I agree that Focus Group Limited may use the information I provide to assess my
                application and contact me about this role, in line with the{" "}
                <Link href="/privacy" className="underline underline-offset-2 text-navy">
                  privacy notice
                </Link>
                .
              </span>
            </label>
          </div>

          {error && (
            <p className="mt-4 flex items-start gap-2 t-body-sm text-red-600" role="alert">
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-6 py-2.5 font-semibold text-deep transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {busy && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
            Submit application
          </button>
        </form>
      )}

      {phase === "done" && (
        <div role="status">
          <h3 className="t-h4 text-navy flex items-center gap-2">
            <CheckCircle2 size={20} className="text-teal" aria-hidden="true" />
            Application received
          </h3>
          <p className="t-body text-slate mt-3">
            Thank you — your application for {vacancyTitle} and your CV have been received.
            Our team will review them and contact you if we wish to proceed.
          </p>
          {refId && <p className="t-meta text-slate mt-2">Reference: {refId}</p>}
          <div className="mt-6">
            <Link href="/careers" className="inline-flex min-h-[44px] items-center rounded-lg border border-navy px-5 py-2.5 t-body-sm font-semibold text-navy">
              Back to careers
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
