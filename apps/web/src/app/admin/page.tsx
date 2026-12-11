"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Loader2, LogOut, Trash2 } from "lucide-react";

type Screening = {
  degreeRequired: boolean;
  degreeLabel: string;
  minExperienceYears: number;
  location: string | null;
  extra: { id: string; label: string }[];
};

type Vacancy = {
  slug: string;
  title: string;
  unit: string;
  location: string;
  type: string;
  level: string;
  qualification: string;
  summary: string;
  screening: Screening;
  active: boolean;
};

type Application = {
  id: string;
  vacancy_slug: string;
  full_name: string;
  email: string;
  phone: string;
  location: string;
  experience_years: number;
  status: string;
  created_at: string;
  cv_filename: string;
  cv_size_bytes: number;
  has_cv: boolean;
};

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [key, setKey] = useState("");
  const [tab, setTab] = useState<"vacancies" | "applications">("vacancies");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const check = useCallback(() => {
    fetch("/api/admin/login")
      .then((r) => r.json())
      .then((d) => setAuthed(Boolean(d.authed)))
      .catch(() => setAuthed(false));
  }, []);

  useEffect(() => {
    check();
  }, [check]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key }),
      });
      if (!res.ok) return setError("Invalid key.");
      setAuthed(true);
      setKey("");
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
  }

  if (authed === null) {
    return <div className="min-h-screen bg-deep" />;
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-deep px-6">
        <form onSubmit={login} className="w-full max-w-sm rounded-[14px] bg-white p-8">
          <h1 className="t-h4 text-navy">Recruitment admin</h1>
          <p className="t-body-sm text-slate mt-2">Enter the admin key to continue.</p>
          <label className="mt-6 block">
            <span className="t-body-sm font-semibold text-navy">Admin key</span>
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-divider px-3 py-2.5 t-body-sm text-navy focus:border-teal focus:outline-none"
              autoComplete="current-password"
            />
          </label>
          {error && <p className="mt-3 t-body-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-brand-green px-6 py-2.5 font-semibold text-deep disabled:opacity-50"
          >
            {busy && <Loader2 size={16} className="animate-spin" />}
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light">
      <header className="border-b border-divider bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <h1 className="t-h4 text-navy">Recruitment admin</h1>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setTab("vacancies")}
              className={`t-body-sm font-semibold ${tab === "vacancies" ? "text-navy underline underline-offset-4" : "text-slate"}`}
            >
              Vacancies
            </button>
            <button
              onClick={() => setTab("applications")}
              className={`t-body-sm font-semibold ${tab === "applications" ? "text-navy underline underline-offset-4" : "text-slate"}`}
            >
              Applications
            </button>
            <button onClick={logout} className="inline-flex items-center gap-1 t-body-sm font-semibold text-slate hover:text-navy">
              <LogOut size={16} /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        {tab === "vacancies" ? <VacanciesAdmin /> : <ApplicationsAdmin />}
      </main>
    </div>
  );
}

function VacanciesAdmin() {
  const [list, setList] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/vacancies")
      .then((r) => r.json())
      .then((d) => setList(d.vacancies ?? []))
      .finally(() => setLoading(false));
  }, []);

  async function save(v: Vacancy) {
    setSaving(v.slug);
    setMessage("");
    try {
      const res = await fetch(`/api/admin/vacancies/${v.slug}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ active: v.active, screening: v.screening }),
      });
      setMessage(res.ok ? "Saved." : "Could not save (is the datastore configured?).");
    } finally {
      setSaving(null);
    }
  }

  if (loading) return <p className="t-body text-slate">Loading…</p>;

  return (
    <div className="space-y-5">
      {message && <p className="t-body-sm text-navy">{message}</p>}
      {list.map((v) => (
        <VacancyEditor key={v.slug} v={v} saving={saving === v.slug} onSave={save} onChange={setList} />
      ))}
    </div>
  );
}

function VacancyEditor({
  v,
  saving,
  onSave,
  onChange,
}: {
  v: Vacancy;
  saving: boolean;
  onSave: (v: Vacancy) => void;
  onChange: (fn: (list: Vacancy[]) => Vacancy[]) => void;
}) {
  const [extraText, setExtraText] = useState(v.screening.extra.map((e) => `${e.id} | ${e.label}`).join("\n"));

  function update(patch: Partial<Screening>) {
    onChange((list) => list.map((x) => (x.slug === v.slug ? { ...x, screening: { ...x.screening, ...patch } } : x)));
  }

  function persist() {
    const extra = extraText
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const [id, ...rest] = l.split("|").map((s) => s.trim());
        return { id, label: rest.join(" | ") || id };
      });
    const screening = { ...v.screening, extra };
    onChange((list) => list.map((x) => (x.slug === v.slug ? { ...x, screening } : x)));
    onSave({ ...v, screening });
  }

  return (
    <div className="rounded-[14px] border border-divider bg-white p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="t-h5 text-navy">{v.title}</h2>
          <p className="t-meta text-slate mt-0.5">{v.unit} · {v.location || "—"}</p>
        </div>
        <label className="inline-flex items-center gap-2 t-body-sm font-semibold text-navy">
          <input
            type="checkbox"
            checked={v.active}
            onChange={(e) => onChange((list) => list.map((x) => (x.slug === v.slug ? { ...x, active: e.target.checked } : x)))}
            className="h-4 w-4 accent-teal"
          />
          Active
        </label>
      </div>

      <div className="mt-5 grid-12 gap-y-4">
        <label className="col-span-4 md:col-span-4 lg:col-span-3 inline-flex items-center gap-2 t-body-sm font-semibold text-navy">
          <input
            type="checkbox"
            checked={v.screening.degreeRequired}
            onChange={(e) => update({ degreeRequired: e.target.checked })}
            className="h-4 w-4 accent-teal"
          />
          Degree required
        </label>
        <label className="col-span-4 md:col-span-4 lg:col-span-3">
          <span className="t-body-sm font-semibold text-navy">Min years</span>
          <input
            type="number"
            min={0}
            value={v.screening.minExperienceYears}
            onChange={(e) => update({ minExperienceYears: Number(e.target.value) || 0 })}
            className="mt-1 w-full rounded-lg border border-divider px-3 py-2 t-body-sm text-navy"
          />
        </label>
        <label className="col-span-4 md:col-span-8 lg:col-span-6">
          <span className="t-body-sm font-semibold text-navy">Location (blank = not required)</span>
          <input
            type="text"
            value={v.screening.location ?? ""}
            onChange={(e) => update({ location: e.target.value.trim() || null })}
            className="mt-1 w-full rounded-lg border border-divider px-3 py-2 t-body-sm text-navy"
          />
        </label>
        <label className="col-span-4 md:col-span-8 lg:col-span-12">
          <span className="t-body-sm font-semibold text-navy">Degree label</span>
          <input
            type="text"
            value={v.screening.degreeLabel}
            onChange={(e) => update({ degreeLabel: e.target.value })}
            className="mt-1 w-full rounded-lg border border-divider px-3 py-2 t-body-sm text-navy"
          />
        </label>
        <label className="col-span-4 md:col-span-8 lg:col-span-12">
          <span className="t-body-sm font-semibold text-navy">Extra requirements (one per line: id | label)</span>
          <textarea
            rows={3}
            value={extraText}
            onChange={(e) => setExtraText(e.target.value)}
            className="mt-1 w-full rounded-lg border border-divider px-3 py-2 t-body-sm text-navy"
          />
        </label>
      </div>

      <div className="mt-5">
        <button
          type="button"
          disabled={saving}
          onClick={persist}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-brand-green px-5 py-2 t-body-sm font-semibold text-deep disabled:opacity-50"
        >
          {saving && <Loader2 size={14} className="animate-spin" />}
          Save
        </button>
      </div>
    </div>
  );
}

function ApplicationsAdmin() {
  const [apps, setApps] = useState<Application[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    fetch("/api/admin/applications")
      .then((r) => r.json())
      .then((d) => {
        setApps(d.applications ?? []);
        setTotal(d.total ?? 0);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function remove(id: string) {
    if (!confirm("Delete this application and its CV? This cannot be undone.")) return;
    await fetch(`/api/admin/applications/${id}`, { method: "DELETE" });
    load();
  }

  if (loading) return <p className="t-body text-slate">Loading…</p>;

  if (!apps.length) {
    return (
      <p className="t-body text-slate">
        No applications yet. {total ? "" : "The datastore may not be configured, or no one has applied."}
      </p>
    );
  }

  return (
    <div>
      <p className="t-meta text-slate mb-4">{total} application{total === 1 ? "" : "s"}</p>
      <div className="space-y-3">
        {apps.map((a) => (
          <div key={a.id} className="rounded-[12px] border border-divider bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="t-body-sm font-semibold text-navy">{a.full_name}</p>
                <p className="t-meta text-slate">
                  {a.email} · {a.vacancy_slug} · {new Date(a.created_at).toLocaleDateString("en-GB")}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {a.has_cv && (
                  <a
                    href={`/api/admin/applications/${a.id}/cv`}
                    className="inline-flex items-center gap-1 t-body-sm font-semibold text-navy hover:text-teal"
                  >
                    <Download size={14} /> {a.cv_filename || "CV"}
                  </a>
                )}
                <button
                  onClick={() => remove(a.id)}
                  className="inline-flex items-center gap-1 t-body-sm font-semibold text-red-600"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
