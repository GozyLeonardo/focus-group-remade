import type { Metadata } from "next";
import { ShieldCheck, FileCheck2, RefreshCw } from "lucide-react";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { PrimaryButton } from "@/components/ui/Buttons";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { certification } from "@/data/credibility";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Quality & ISO 9001:2015",
  description:
    "Focus Group's quality management system is aligned to ISO 9001:2015, with audited processes covering delivery, documentation and continuous improvement.",
  path: "/quality",
});

const pillars = [
  { icon: ShieldCheck, title: "Delivery", body: "Documented delivery method: discover, design, deploy and operate, with milestone sign-off at each stage." },
  { icon: FileCheck2, title: "Documentation", body: "Controlled records, handover documentation and audit trails for every engagement." },
  { icon: RefreshCw, title: "Continuous improvement", body: "Audited processes reviewed and improved, with lessons fed back into delivery." },
];

export default function QualityPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Quality management"
        title="Quality is a process, not a promise."
        description="Focus Group operates a quality management system aligned to ISO 9001:2015. Delivery, documentation and continuous improvement are governed by audited processes — not left to individual habit."
        ctaLabel="Request quality documentation"
        ctaHref="/contact?intent=credentials"
      />

      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader eyebrow={certification.standard} title={certification.title} />
              <RevealOnScroll className="mt-6 flex flex-col gap-4">
                <p className="t-body-lg text-navy">{certification.statement}</p>
                <p className="t-body text-slate">{certification.scope}</p>
                <p className="t-body-sm text-slate">
                  The applicable standard and its current scope are stated in the certificate
                  itself, which is released to clients, partners and procurement teams on request.
                </p>
              </RevealOnScroll>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <StandardCard className="flex flex-col gap-4">
                <span className="t-eyebrow text-teal">Certification</span>
                <p className="t-display-2 text-navy leading-none">ISO<br />9001:2015</p>
                <p className="t-body-sm text-slate">
                  Quality management system. Certificate and current scope available to verified
                  requesters.
                </p>
                <PrimaryButton href="/contact?intent=credentials" className="w-full">
                  Request the certificate
                </PrimaryButton>
              </StandardCard>
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader
            eyebrow="What it governs"
            title="Three controls that keep delivery honest"
            description="Certification is only meaningful if it changes how work is done. These are the areas the system governs."
          />
          <StaggerContainer className="grid-12 mt-12">
            {pillars.map((p, i) => (
              <StaggerItem key={p.title} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-3">
                  <p.icon size={26} strokeWidth={1.7} className="text-teal" aria-hidden="true" />
                  <h3 className="t-h5 text-navy">{p.title}</h3>
                  <p className="t-body-sm text-slate">{p.body}</p>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>

      <Section pad="medium">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                eyebrow="Procurement"
                title="Evidence for due diligence"
                description="Procurement teams, partners and international organisations can request the certificate, quality documentation and corporate registration information through a single pathway."
              />
              <div className="mt-8">
                <PrimaryButton href="/contact?intent=credentials">Request corporate information</PrimaryButton>
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                title="Related"
                links={[
                  { label: "Corporate credentials", href: "/credentials" },
                  { label: "How we deliver", href: "/how-we-deliver" },
                  { label: "Leadership", href: "/leadership" },
                  { label: "The group", href: "/company" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
