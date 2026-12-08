import {
  Activity, Server, Code, ShieldCheck, Workflow, Puzzle, Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SiteContainer } from "@/components/ui/Layout";
import { Eyebrow, DisplayHeading } from "@/components/ui/Typography";
import { PrimaryButton, TextLink } from "@/components/ui/Buttons";
import { RevealOnScroll } from "@/components/ui/Motion";

const ICONS: Record<string, LucideIcon> = {
  Activity, Server, Code, ShieldCheck, Workflow, Puzzle, Sparkles,
};

export function PillarIcon({ name, size = 28 }: { name: string; size?: number }) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.7} aria-hidden="true" />;
}

export function PageHero({
  eyebrow,
  title,
  description,
  ctaLabel = "Enquire now",
  ctaHref = "/contact",
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  return (
    <section className={`${dark ? "bg-deep text-white" : "bg-light text-navy"} pt-[128px] pb-16 md:pt-[168px] md:pb-24`}>
      <SiteContainer>
        <RevealOnScroll className="max-w-3xl flex flex-col gap-5">
          <Eyebrow tone={dark ? "white" : "teal"}>{eyebrow}</Eyebrow>
          <DisplayHeading level="display-2" className={dark ? "text-white" : "text-navy"}>
            {title}
          </DisplayHeading>
          <p className={`t-body-lg ${dark ? "text-white/70" : "text-slate"}`}>{description}</p>
          {ctaLabel && (
            <div className="pt-2">
              {dark ? (
                <PrimaryButton href={ctaHref} className="btn-light">{ctaLabel}</PrimaryButton>
              ) : (
                <PrimaryButton href={ctaHref}>{ctaLabel}</PrimaryButton>
              )}
            </div>
          )}
        </RevealOnScroll>
      </SiteContainer>
    </section>
  );
}

export function CrossLinks({
  title = "Related",
  links,
  tone = "light",
}: {
  title?: string;
  links: { label: string; href: string; note?: string }[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div className={`rounded-[14px] border p-8 ${dark ? "border-white/15 bg-white/5" : "border-divider bg-light"}`}>
      <p className={`t-eyebrow mb-4 ${dark ? "text-white/60" : "text-slate"}`}>{title}</p>
      <ul className="flex flex-col gap-3">
        {links.map((l) => (
          <li key={l.href} className="flex flex-col gap-1">
            <TextLink href={l.href} onDark={dark}>
              {l.label}
            </TextLink>
            {l.note && (
              <span className={`t-meta ${dark ? "text-white/50" : "text-slate"}`}>{l.note}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
