"use client";

import { useEffect, useState } from "react";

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
    <div className="sticky top-0 z-50 bg-deep text-white" role="region" aria-label="Local time in Lagos">
      <div className="container-x flex h-8 items-center justify-end gap-2 whitespace-nowrap text-[11.5px]">
        <span className="inline-flex items-center gap-1.5 tabular-nums font-semibold">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-green" aria-hidden="true" />
          Lagos · {time} WAT
        </span>
      </div>
    </div>
  );
}
