"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/lib/useInView";

/**
 * Statistic block with a number counter. Animate only approved values.
 * Respects prefers-reduced-motion (jumps straight to the final value).
 */
export function StatBlock({
  value,
  suffix = "",
  label,
  tone = "light",
}: {
  value: number;
  suffix?: string;
  label: string;
  tone?: "light" | "dark";
}) {
  const { ref, inView } = useInView(0.5);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const onDark = tone === "dark";
  return (
    <div ref={ref} className="flex flex-col gap-1">
      <span
        className={`t-h2 ${onDark ? "text-white" : "text-navy"}`}
        aria-label={`${value}${suffix}`}
      >
        {display}
        {suffix}
      </span>
      <span className={`t-meta ${onDark ? "text-white/60" : "text-slate"}`}>
        {label}
      </span>
    </div>
  );
}
