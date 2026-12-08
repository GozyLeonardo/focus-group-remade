export function SiteContainer({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`container-x ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  tone = "light",
  pad = "major",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "light-grey" | "dark";
  pad?: "major" | "medium" | "compact";
  id?: string;
}) {
  const toneClass =
    tone === "light"
      ? "bg-white"
      : tone === "light-grey"
        ? "bg-light"
        : "bg-deep text-white";
  const padClass =
    pad === "major"
      ? "py-[88px] md:py-[128px]"
      : pad === "medium"
        ? "py-[64px] md:py-[104px]"
        : "py-[56px] md:py-[72px]";
  return (
    <section id={id} className={`${toneClass} ${padClass} ${className}`}>
      {children}
    </section>
  );
}

export function Divider({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <hr
      aria-hidden="true"
      className={`border-0 h-px w-full ${tone === "light" ? "bg-divider" : "bg-white/15"}`}
    />
  );
}

export function IconWrapper({
  children,
  size = "md",
  tone = "light",
}: {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  tone?: "light" | "dark";
}) {
  const sizeClass =
    size === "lg" ? "h-14 w-14" : size === "md" ? "h-11 w-11" : "h-9 w-9";
  return (
    <div
      className={`${sizeClass} flex items-center justify-center rounded-[8px] ${
        tone === "light" ? "bg-light text-navy" : "bg-white/10 text-white"
      }`}
    >
      {children}
    </div>
  );
}
