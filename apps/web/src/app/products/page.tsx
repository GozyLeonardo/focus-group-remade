import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard } from "@/components/ui/Cards";
import { TextLink } from "@/components/ui/Buttons";
import { products } from "@/data/content";

export const metadata: Metadata = pageMeta({
  title: "Products",
  description:
    "Focus Group's product portfolio: HRWorkplace, e-Ligal, Workplace Procure, Workplace Asset and WorkplacePay.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Product catalogue"
        title="Software, already in market."
        description="Soft Solution Concept Limited engineers Focus Group's proprietary product portfolio — commercialised platforms that lift enterprise productivity and operational excellence, alongside bespoke development."
      />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="In market" title="The Workplace suite and platforms" />
          <StaggerContainer className="grid-12 mt-12">
            {products.map((p, i) => (
              <StaggerItem key={p.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-3">
                  <span className="t-meta text-slate">{p.tagline}</span>
                  <h3 className="t-h4 text-navy">{p.name}</h3>
                  <p className="t-body-sm text-slate">{p.desc}</p>
                  <div className="mt-auto pt-3">
                    <TextLink href={`/products/${p.slug}`}>View product</TextLink>
                  </div>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>
      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader eyebrow="Beyond the catalogue" title="Bespoke software" description="For problems no off-the-shelf product fits, the group builds bespoke applications — including documented KPI, cooperative and HMO systems." />
          <div className="mt-8">
            <TextLink href="/bespoke">Explore bespoke software</TextLink>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
