import { ArrowRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type CommonProps = {
  children: React.ReactNode;
};

/* ---------- Primary ---------- */
export function PrimaryButton({
  href,
  children,
  className = "",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: string }) {
  const cls = `btn btn-primary ${className}`;
  if (href) {
    return (
      <a href={href} className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

/* ---------- Secondary ---------- */
export function SecondaryButton({
  href,
  children,
  className = "",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: string }) {
  const cls = `btn btn-secondary ${className}`;
  if (href) {
    return (
      <a href={href} className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

/* ---------- Light (on dark) ---------- */
export function LightButton({
  href,
  children,
  className = "",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: string }) {
  const cls = `btn btn-light ${className}`;
  if (href) {
    return (
      <a href={href} className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

/* ---------- Text link ---------- */
export function TextLink({
  href = "#",
  onDark = false,
  children,
  className = "",
}: CommonProps & { href?: string; onDark?: boolean; className?: string }) {
  return (
    <a
      href={href}
      className={`text-link ${onDark ? "text-link--on-dark" : ""} ${className}`}
    >
      <span>{children}</span>
      <ArrowRight className="link-arrow" size={16} strokeWidth={1.7} aria-hidden="true" />
    </a>
  );
}
