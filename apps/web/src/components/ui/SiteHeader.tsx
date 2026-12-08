"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PrimaryButton } from "./Buttons";

const NAV_ITEMS = [
  { label: "Solutions", href: "/solutions" },
  { label: "Businesses", href: "/businesses" },
  { label: "Products", href: "/products" },
  { label: "Industries", href: "/industries" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Company", href: "/company" },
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
        className={`fixed top-0 inset-x-0 z-50 bg-white transition-[height,border-color] ${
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
            className="hidden lg:flex items-center mx-auto"
            style={{ gap: "22px" }}
          >
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block shrink-0">
            <PrimaryButton href="/contact">Enquire now</PrimaryButton>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center h-11 w-11 -mr-2 text-navy"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} strokeWidth={1.7} /> : <Menu size={24} strokeWidth={1.7} />}
          </button>
        </div>
      </header>

      <MobileNavigation open={open} onClose={() => setOpen(false)} />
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
  return (
    <div
      className={`fixed inset-0 z-40 bg-white lg:hidden overflow-y-auto transition-opacity ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      style={{ transitionDuration: "200ms" }}
      aria-hidden={!open}
    >
      <nav
        aria-label="Mobile"
        className="container-x pt-[96px] pb-10 flex flex-col gap-1"
      >
        {[...NAV_ITEMS, ...MOBILE_EXTRA].map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="flex items-center justify-between py-4 text-navy t-h4 font-semibold border-b border-divider"
          >
            {item.label}
            <span className="text-teal text-xl leading-none">›</span>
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
