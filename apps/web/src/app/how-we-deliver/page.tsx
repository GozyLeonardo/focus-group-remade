import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { DarkFeatureCard } from "@/components/ui/Cards";
import { approach } from "@/data/content";

export const metadata: Metadata = pageMeta({
  title: "How we deliver",
  description:
    "Focus Group's four-stage delivery model — Discover, Design, Deploy and Operate — under ISO 9001:2015-aligned quality management.",
  path: "/how-we-deliver",
});

export default function HowWeDeliverPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Our approach"
        title="How we deliver — every engagement."
        description="A four-stage delivery model that translates client objectives into measurable outcomes — quality-managed end to end under ISO 9001:2015."
      />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="Four stages" title="Discover · Design · Deploy · Operate" />
          <StaggerContainer className="grid-12 mt-12">
            {approach.map((s, i) => (
              <StaggerItem key={s.n} index={i} className="col-span-4 md:col-span-4 lg:col-span-6">
                <DarkFeatureCard className="h-full">
                  <p className="t-eyebrow text-teal">{s.n}</p>
                  <h3 className="t-h4 mt-2">{s.name}</h3>
                  <p className="t-body-sm text-white/70 mt-2">{s.desc}</p>
                </DarkFeatureCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>
      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader eyebrow="Quality" title="Quality-managed · ISO 9001:2015" description="Documented processes, auditable controls and continuous improvement across delivery, documentation and support." />
        </SiteContainer>
      </Section>
    </Shell>
  );
}
