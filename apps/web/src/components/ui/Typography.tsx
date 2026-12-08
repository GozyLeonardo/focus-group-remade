export function Eyebrow({
  children,
  tone = "teal",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "teal" | "navy" | "slate" | "white";
  className?: string;
}) {
  const toneClass =
    tone === "teal"
      ? "text-teal"
      : tone === "navy"
        ? "text-navy"
        : tone === "slate"
          ? "text-slate"
          : "text-white";
  return <span className={`t-eyebrow ${toneClass} ${className}`}>{children}</span>;
}

export function DisplayHeading({
  as: Tag = "h1",
  level = "display-1",
  children,
  className = "",
}: {
  as?: "h1" | "h2" | "h3";
  level?: "display-1" | "display-2" | "h1" | "h2" | "h3";
  children: React.ReactNode;
  className?: string;
}) {
  return <Tag className={`t-${level} ${className}`}>{children}</Tag>;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}) {
  const onDark = tone === "dark";
  return (
    <div
      className={`flex flex-col gap-4 ${align === "center" ? "items-center text-center" : "items-start"}`}
    >
      <Eyebrow tone={onDark ? "white" : "teal"}>{eyebrow}</Eyebrow>
      <h2 className={`t-h2 ${onDark ? "text-white" : "text-navy"}`}>{title}</h2>
      {description && (
        <p
          className={`t-body-lg max-w-2xl ${onDark ? "text-white/70" : "text-slate"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
