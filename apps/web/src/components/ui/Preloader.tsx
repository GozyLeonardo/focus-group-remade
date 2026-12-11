"use client";

import { useEffect, useState } from "react";

/**
 * Branded preloader shown once on the initial page load, then faded out and
 * removed from the DOM. Self-contained (no animation library); the overlay is
 * opaque and above everything so there is no flash of unstyled content.
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const fade = window.setTimeout(() => setDone(true), 1900);
    const remove = window.setTimeout(() => setGone(true), 2600);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(remove);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`preloader${done ? " preloader--done" : ""}`} aria-hidden="true">
      <img src="/logo.png" alt="" className="preloader__logo" />
      <p className="preloader__word">Focus Group</p>
      <div className="preloader__bar">
        <i />
      </div>
    </div>
  );
}
