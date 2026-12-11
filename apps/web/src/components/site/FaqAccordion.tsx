"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Q = { q: string; a: string };

export function FaqAccordion({ items }: { items: Q[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="overflow-hidden rounded-[14px] border border-divider bg-white">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="t-body font-semibold text-navy">{item.q}</span>
              <ChevronDown
                size={18}
                strokeWidth={1.7}
                aria-hidden="true"
                className={`shrink-0 text-teal transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>
            <div hidden={!isOpen} className="px-5 pb-5">
              <p className="t-body-sm text-slate">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
