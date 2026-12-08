"use client";

import { createContext, useContext } from "react";
import { useInView } from "@/lib/useInView";

/* ---------- RevealOnScroll ---------- */

export function RevealOnScroll({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "figure";
}) {
  const { ref, inView } = useInView();
  return (
    <Tag ref={ref as never} className={`reveal ${inView ? "is-in" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

/* ---------- Image reveal ---------- */

export function ImageReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, inView } = useInView(0.18);
  return (
    <figure
      ref={ref as never}
      className={`reveal-img ${inView ? "is-in" : ""} ${className}`}
    >
      {children}
    </figure>
  );
}

/* ---------- Stagger ---------- */

const StaggerContext = createContext<{ inView: boolean }>({ inView: false });

export function StaggerContainer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, inView } = useInView(0.18);
  return (
    <StaggerContext.Provider value={{ inView }}>
      <div ref={ref} className={className}>
        {children}
      </div>
    </StaggerContext.Provider>
  );
}

export function StaggerItem({
  children,
  index = 0,
  className = "",
}: {
  children: React.ReactNode;
  index?: number;
  className?: string;
}) {
  const { inView } = useContext(StaggerContext);
  const delay = Math.min(index * 90, 450);
  return (
    <div
      className={`reveal-item ${inView ? "is-in" : ""} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
