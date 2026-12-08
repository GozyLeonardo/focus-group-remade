import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks, PillarIcon } from "@/components/site/PageParts";
import { pageMeta } from "@/lib/seo";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard } from "@/components/ui/Cards";
import { TextLink } from "@/components/ui/Buttons";
import { pillars, businesses } from "@/data/content";

export const metadata: Metadata = pageMeta({
  title: "Solution portfolio",
  description:
    "Six capabilities spanning managed services, infrastructure, software, security, automation and bespoke solutions, with AI embedded across all of them.",
  path: "/solutions",
});

export default function SolutionsPage() {
  const core = pillars.filter((p) => p.slug !== "artificial-intelligence");
  const ai = pillars.find((p) => p.slug === "artificial-intelligence")!;
  return (
    <Shell>
      <PageHero
        eyebrow="Solution portfolio"
        title="Six capabilities. One delivery engine."
        description="Tailored solutions for organisations managing infrastructure, people and data across the private and public sectors — delivered by five specialist businesses working as one group. AI is embedded across all of them."
      />

      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="MISSAB+"
            title="The pillars, and the plus"
            description="Six capabilities form the core of every engagement. The plus — artificial intelligence — runs through all of them rather than sitting apart."
          />
          <StaggerContainer className="grid-12 mt-12">
            {core.map((p, i) => (
              <StaggerItem key={p.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-3">
                  <div className="text-teal"><PillarIcon name={p.icon} /></div>
                  <span className="t-meta text-slate">{String(i + 1).padStart(2, "0")} / MISSAB+</span>
                  <h3 className="t-h5 text-navy">{p.name}</h3>
                  <p className="t-body-sm text-slate">{p.short}</p>
                  <div className="mt-auto pt-3">
                    <TextLink href={`/solutions/${p.slug}`}>Explore pillar</TextLink>
                  </div>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <RevealOnScroll className="mt-10">
            <div className="rounded-[14px] bg-deep text-white p-8 md:p-10 grid-12 gap-6 items-center">
              <div className="col-span-4 md:col-span-2 lg:col-span-2">
                <span className="t-display-1 text-teal leading-none">+</span>
              </div>
              <div className="col-span-4 md:col-span-6 lg:col-span-6 flex flex-col gap-2">
                <span className="t-meta text-white/50">The plus</span>
                <h3 className="t-h4">{ai.name}</h3>
                <p className="t-body-sm text-white/70">{ai.short}</p>
              </div>
              <div className="col-span-4 md:col-span-8 lg:col-span-4 md:text-right">
                <TextLink href={`/solutions/${ai.slug}`} onDark>How AI applies</TextLink>
              </div>
            </div>
          </RevealOnScroll>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader eyebrow="How it comes together" title="One group, many capabilities" />
          <div className="grid-12 mt-10 gap-y-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-7 flex flex-col gap-4">
              <p className="t-body-lg text-slate">
                A single business problem rarely maps to a single business. Reliable
                infrastructure draws on InfraFocus; connectivity on ConnectFocus;
                automation on SoftFocus; smart systems on SmartFocus; software
                products on Soft Solution Concept Limited. Focus Group coordinates
                them so you deal with one accountable partner.
              </p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                title="Explore"
                links={[
                  { label: "The five businesses", href: "/businesses", note: "Specialist arms of one group" },
                  { label: "Products", href: "/products", note: "HRWorkplace, e-Ligal and the Workplace suite" },
                  { label: "Industries", href: "/industries", note: "Six sectors we serve" },
                  { label: "How we deliver", href: "/how-we-deliver", note: "Discover · Design · Deploy · Operate" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
