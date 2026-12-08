import Image from "next/image";
import { Building2, FileText, Quote } from "lucide-react";
import { StandardCard } from "@/components/ui/Cards";
import { TextLink } from "@/components/ui/Buttons";
import { RevealOnScroll } from "@/components/ui/Motion";
import type { Leader, CaseStudy, Award, Credential } from "@/data/credibility";

export function Initials({ name }: { name: string }) {
  const initials = name
    .replace(/(Dr\.|Mr\.?|Mrs\.?|Miss\.?|Ms\.?)/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
  return (
    <div className="aspect-[4/5] w-full rounded-[14px] bg-deep flex items-center justify-center">
      <span className="t-display-2 text-white/25 select-none" aria-hidden="true">
        {initials}
      </span>
    </div>
  );
}

export function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <div className="flex flex-col gap-4">
      {leader.photo ? (
        <Image
          src={leader.photo}
          alt={`Portrait of ${leader.name}`}
          width={2048}
          height={2560}
          sizes="(max-width: 768px) 100vw, 33vw"
          className="aspect-[4/5] w-full rounded-[14px] object-cover object-top bg-light"
        />
      ) : (
        <Initials name={leader.name} />
      )}
      <div>
        <h3 className="t-h5 text-navy">{leader.name}</h3>
        <p className="t-meta text-teal mt-1">{leader.role}</p>
      </div>
    </div>
  );
}

export function CaseCard({ study }: { study: CaseStudy }) {
  return (
    <StandardCard className="h-full flex flex-col gap-3">
      <span className="t-eyebrow text-teal">{study.sectorLabel}</span>
      <h3 className="t-h5 text-navy">{study.client}</h3>
      <p className="t-body-sm text-slate">{study.challenge}</p>
      <dl className="mt-auto pt-3 flex flex-col gap-2 text-body-sm">
        <div>
          <dt className="t-meta text-slate">Outcome</dt>
          <dd className="text-navy">{study.outcome}</dd>
        </div>
      </dl>
      <div className="pt-2">
        <TextLink href={`/case-studies/${study.slug}`}>Read the case study</TextLink>
      </div>
    </StandardCard>
  );
}

export function AwardRow({ award }: { award: Award }) {
  return (
    <li className="grid grid-cols-12 gap-4 py-6 border-b border-divider items-baseline">
      <span className="col-span-3 md:col-span-2 t-h5 text-teal">{award.year}</span>
      <div className="col-span-9 md:col-span-7">
        <p className="t-body text-navy font-semibold">{award.title}</p>
        <p className="t-meta text-slate mt-1">{award.awardingBody}</p>
      </div>
      <span className="col-span-12 md:col-span-3 t-meta text-slate md:text-right">{award.kind}</span>
    </li>
  );
}

export function CredentialCard({ doc }: { doc: Credential }) {
  const href = `/contact?intent=credentials&doc=${encodeURIComponent(doc.slug)}`;
  return (
    <StandardCard className="h-full flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <FileText size={22} strokeWidth={1.7} className="text-teal shrink-0" aria-hidden="true" />
        <span className="t-meta text-slate border border-divider rounded-full px-2.5 py-0.5">{doc.category}</span>
      </div>
      <h3 className="t-h5 text-navy">{doc.title}</h3>
      <p className="t-body-sm text-slate">{doc.description}</p>
      <p className="t-meta text-slate mt-auto pt-2">Version {doc.version} · Released on request</p>
      <div className="pt-1">
        <TextLink href={href}>Request this document</TextLink>
      </div>
    </StandardCard>
  );
}

export function QuoteBlock({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <RevealOnScroll className="flex flex-col gap-6">
      <Quote size={36} strokeWidth={1.4} className="text-teal" aria-hidden="true" />
      <blockquote className="t-h2 text-white leading-tight">{quote}</blockquote>
      <figcaption className="t-body-sm text-white/70">
        <span className="block text-white">{name}</span>
        {role}
      </figcaption>
    </RevealOnScroll>
  );
}

export function OrgStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="t-h4 text-navy">{value}</span>
      <span className="t-meta text-slate">{label}</span>
    </div>
  );
}

export function CompanyMark() {
  return <Building2 size={20} strokeWidth={1.7} className="text-teal" aria-hidden="true" />;
}
