import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard } from "@/components/ui/Cards";
import { scotia } from "@/data/content";

export const metadata: Metadata = pageMeta({
  title: "SCOTIA",
  description:
    "The six commitments behind how Focus Group serves enterprise and public-sector clients: service, innovation, one-stop shop, trust, industry knowledge and agility.",
  path: "/scotia",
});

export default function ScotiaPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Value proposition"
        title="The SCOTIA effect."
        description="Six commitments — built into every engagement — that distinguish how Focus Group serves enterprise and public-sector clients."
      />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="Six commitments" title="What SCOTIA means" />
          <StaggerContainer className="grid-12 mt-12">
            {scotia.map((s, i) => (
              <StaggerItem key={s.letter} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-2">
                  <span className="t-display-2 text-pale leading-none">{s.letter}</span>
                  <span className="t-meta text-slate">Pillar 0{i + 1}</span>
                  <h3 className="t-h5 text-navy">{s.name}</h3>
                  <p className="t-body-sm text-slate">{s.desc}</p>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
