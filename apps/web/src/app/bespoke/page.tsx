import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard } from "@/components/ui/Cards";
import { bespoke } from "@/data/content";

export const metadata: Metadata = pageMeta({
  title: "Bespoke software",
  description:
    "Tailored application development from Focus Group — including documented KPI, cooperative management and HMO information systems.",
  path: "/bespoke",
});

export default function BespokePage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Bespoke software"
        title="Software shaped to the problem."
        description="Where no off-the-shelf product fits, Focus Group conceives, designs, builds, tests and deploys a tailored application — then supports it locally after it is live."
      />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="Documented solutions" title="Bespoke systems built by the group" description="These systems are documented in the group's material. Current commercial availability of each is being confirmed — request details with an enquiry." />
          <StaggerContainer className="grid-12 mt-12">
            {bespoke.map((b, i) => (
              <StaggerItem key={b.slug} index={i} className="col-span-4 md:col-span-8 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="t-h5 text-navy">{b.name}</h3>
                    <span className="t-meta text-teal border border-pale rounded-full px-2 py-0.5">Review</span>
                  </div>
                  <p className="t-body-sm text-slate">{b.desc}</p>
                  <ul className="flex flex-wrap gap-1.5 mt-2">
                    {b.modules.map((m) => (
                      <li key={m} className="t-meta text-navy border border-divider bg-light rounded-full px-2.5 py-0.5">{m}</li>
                    ))}
                  </ul>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>
      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <CrossLinks title="Related" links={[{ label: "Products", href: "/products" }, { label: "Soft Solution Concept Limited", href: "/businesses/softsolutions" }, { label: "Enquire", href: "/contact" }]} />
        </SiteContainer>
      </Section>
    </Shell>
  );
}
