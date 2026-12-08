"use client";

import { useEffect, useState } from "react";
import { company } from "@/data/content";

export function TopBar() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="sticky top-0 z-50 bg-deep text-white">
      <div className="container-x flex h-8 items-center justify-between gap-x-6 overflow-hidden whitespace-nowrap text-[11.5px]">
        <span className="hidden text-white/70 sm:inline">
          Enterprise ICT · ISO 9001:2015 · Lagos / FCT / Rivers
        </span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
            Lagos · {time} WAT
          </span>
          <a href={company.phoneHref} className="font-semibold hover:text-white/80">
            {company.phoneDisplay}
          </a>
          <a href={`mailto:${company.email}`} className="hidden text-white/70 hover:text-white sm:inline">
            {company.email}
          </a>
        </div>
      </div>
    </div>
  );
}
