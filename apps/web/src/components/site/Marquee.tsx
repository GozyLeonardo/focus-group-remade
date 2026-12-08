import { pillars } from "@/data/content";

export function Marquee() {
  const names = pillars.map((p) => p.name);
  const doubled = [...names, ...names];

  return (
    <div className="relative overflow-hidden border-b border-divider bg-light py-3" aria-hidden="true">
      <div className="animate-[marquee-ltr_30s_linear_infinite] flex w-max gap-9 whitespace-nowrap">
        {doubled.map((n, i) => (
          <span
            key={i}
            className="flex items-center gap-9 text-[11px] font-bold uppercase tracking-[.2em] text-slate-600"
          >
            {n}
            <span className="text-emerald-500">◆</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-light to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-light to-transparent" />
    </div>
  );
}
