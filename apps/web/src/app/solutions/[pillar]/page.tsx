import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/Shell";
import { pageMeta } from "@/lib/seo";
import { PageHero, CrossLinks, PillarIcon } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard } from "@/components/ui/Cards";
import { TextLink } from "@/components/ui/Buttons";
import { pillars, businesses } from "@/data/content";

const PILLAR_BUSINESSES: Record<string, string[]> = {
  "managed-services": ["infrafocus"],
  infrastructure: ["infrafocus", "connectfocus"],
  software: ["softfocus", "softsolutions"],
  security: ["infrafocus", "smartfocus"],
  automation: ["softfocus"],
  bespoke: ["softsolutions"],
  "artificial-intelligence": ["softsolutions", "softfocus", "smartfocus"],
};

export function generateStaticParams() {
  return pillars.map((p) => ({ pillar: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pillar: string }> }): Promise<Metadata> {
  const { pillar } = await params;
  const data = pillars.find((p) => p.slug === pillar);
  if (!data) return pageMeta({ title: "Solution", description: "Focus Group capability.", path: `/solutions/${pillar}`, noindex: true });
  return pageMeta({ title: data.name, description: data.desc, path: `/solutions/${pillar}` });
}

export default async function PillarPage({ params }: { params: Promise<{ pillar: string }> }) {
  const { pillar } = await params;
  const data = pillars.find((p) => p.slug === pillar);
  if (!data) notFound();
  const related = businesses.filter((b) => PILLAR_BUSINESSES[data.slug]?.includes(b.slug));

  return (
    <Shell>
      <PageHero eyebrow={data.slug === "artificial-intelligence" ? "MISSAB+ · the plus" : "MISSAB+ pillar"} title={data.name} description={data.desc} />
      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-8">
              <div className="text-teal mb-6"><PillarIcon name={data.icon} size={40} /></div>
              <SectionHeader eyebrow="What this means in practice" title="How we deliver it" description={data.short} />
              <p className="t-body-lg text-slate mt-6">
                {data.slug === "artificial-intelligence"
                  ? "Artificial Intelligence is not a separate silo. It is applied across the group's managed services, infrastructure, software, security, automation and bespoke solutions, wherever it can measurably improve an outcome."
                  : "This capability is delivered by the relevant specialist business within the group, coordinated with the others where a problem spans more than one discipline."}
              </p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              <CrossLinks
                title="Delivered by"
                links={related.map((b) => ({ label: b.name, href: `/businesses/${b.slug}`, note: b.tagline }))}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
      {related.length > 0 && (
        <Section pad="medium" tone="light-grey">
          <SiteContainer>
            <SectionHeader eyebrow="Related business" title="Specialist arms on this pillar" />
            <StaggerContainer className="grid-12 mt-10">
              {related.map((b, i) => (
                <StaggerItem key={b.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                  <StandardCard className="h-full flex flex-col gap-3">
                    <span className="t-eyebrow text-teal">{b.role}</span>
                    <h3 className="t-h5 text-navy">{b.name}</h3>
                    <p className="t-body-sm text-slate">{b.desc}</p>
                    <div className="mt-auto pt-3"><TextLink href={`/businesses/${b.slug}`}>Read more</TextLink></div>
                  </StandardCard>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SiteContainer>
        </Section>
      )}
    </Shell>
  );
}
