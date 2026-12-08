import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard } from "@/components/ui/Cards";
import { TextLink } from "@/components/ui/Buttons";
import { industries } from "@/data/content";

export const metadata: Metadata = pageMeta({
  title: "Industries",
  description:
    "Focus Group delivers technology across financial services, government and education, telecommunications, energy, FMCG and corporate enterprise.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Who we serve"
        title="Trusted across the sectors that power Africa."
        description="From the largest financial institutions to government, telco, FMCG and energy — Focus Group delivers solutions tuned to each industry's operating reality."
      />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="Industries" title="Six sectors" />
          <StaggerContainer className="grid-12 mt-12">
            {industries.map((ind, i) => (
              <StaggerItem key={ind.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-3">
                  <span className="t-meta text-slate">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="t-h5 text-navy">{ind.name}</h3>
                  <p className="t-body-sm text-slate">{ind.desc}</p>
                  <div className="mt-auto pt-3">
                    <TextLink href={`/industries/${ind.slug}`}>Explore sector</TextLink>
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
