"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PrimaryButton } from "./Buttons";

const NAV_ITEMS = [
  { label: "Solutions", href: "/solutions" },
  { label: "Businesses", href: "/businesses" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Company", href: "/company" },
  { label: "Careers", href: "/careers" },
  { label: "FAQs", href: "/faq" },
  { label: "Client Support", href: "/client-support" },
];

const MOBILE_EXTRA = [
  { label: "How We Deliver", href: "/how-we-deliver" },
  { label: "Quality", href: "/quality" },
  { label: "SCOTIA", href: "/scotia" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  // Return focus to the toggle when the menu closes, so keyboard users are not
  // dropped back at the top of the document.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) toggleRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  // Close the mobile menu on Escape, at any scroll position.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-8 inset-x-0 z-50 bg-white transition-[height,border-color] ${
          scrolled ? "h-[76px] border-b border-divider" : "h-[88px] border-b border-transparent"
        }`}
        style={{ transitionDuration: "220ms", transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
      >
        <div className="container-x h-full flex items-center justify-between gap-6">
          {/* Logo */}
          <a href="/" className="flex items-center shrink-0" aria-label="Focus Group Limited — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Focus Group Limited" className="h-10 w-auto" />
          </a>

          {/* Desktop nav (centered) */}
          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center mx-auto"
            style={{ gap: "20px" }}
          >
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden xl:block shrink-0">
            <PrimaryButton href="/contact">Enquire now</PrimaryButton>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={toggleRef}
            type="button"
            className="xl:hidden flex items-center justify-center h-11 w-11 -mr-2 text-navy"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} strokeWidth={1.7} /> : <Menu size={24} strokeWidth={1.7} />}
          </button>
        </div>
      </header>

      <MobileNavigation open={open} onClose={close} />
    </>
  );
}

function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const navRef = useRef<HTMLElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 120);
    return () => window.clearTimeout(t);
  }, [open]);

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
      onKeyDown={(e) => {
        if (e.key !== "Tab" || !navRef.current) return;
        const items = Array.from(
          navRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      }}
      className={`fixed inset-0 z-40 bg-white xl:hidden overflow-y-auto overscroll-contain transition-opacity ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      style={{ transitionDuration: "200ms" }}
    >
      <nav
        ref={navRef}
        aria-label="Mobile"
        className="container-x pt-[132px] pb-12 flex flex-col"
      >
        {[...NAV_ITEMS, ...MOBILE_EXTRA].map((item, i) => (
          <a
            key={item.href}
            ref={i === 0 ? firstLinkRef : undefined}
            href={item.href}
            onClick={onClose}
            className="group flex items-center justify-between gap-4 py-[14px] border-b border-divider font-display text-[19px] font-medium leading-tight tracking-[-0.012em] text-navy transition-colors hover:text-teal"
          >
            {item.label}
            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              className="shrink-0 self-center text-slate transition-colors group-hover:text-teal"
              aria-hidden="true"
            />
          </a>
        ))}
        <div className="mt-8">
          <PrimaryButton href="/contact" className="w-full">
            Enquire now
          </PrimaryButton>
        </div>
      </nav>
    </div>
  );
}
