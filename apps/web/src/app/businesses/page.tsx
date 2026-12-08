import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard } from "@/components/ui/Cards";
import { TextLink } from "@/components/ui/Buttons";
import { businesses } from "@/data/content";

export const metadata: Metadata = pageMeta({
  title: "Businesses",
  description:
    "Five specialist businesses — infrastructure, connectivity, software, IoT and product engineering — operating as one integrated group.",
  path: "/businesses",
});

export default function BusinessesPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Group structure"
        title="Five specialist arms. One integrated group."
        description="Each business owns deep capability in its domain. Together they deliver end-to-end ICT solutions from a single source — as specialist arms of Focus Group Limited, not competing brands."
      />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="The businesses" title="The five specialist businesses" />
          <StaggerContainer className="grid-12 mt-12">
            {businesses.map((b, i) => (
              <StaggerItem key={b.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-3">
                  <span className="t-eyebrow text-teal">{b.role}</span>
                  <h3 className="t-h4 text-navy">{b.name}</h3>
                  <p className="t-body-sm text-slate">{b.desc}</p>
                  <div className="mt-auto pt-3">
                    <TextLink href={`/businesses/${b.slug}`}>About {b.name}</TextLink>
                  </div>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
