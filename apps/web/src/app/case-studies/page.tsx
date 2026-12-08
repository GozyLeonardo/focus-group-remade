import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { CaseCard } from "@/components/site/CredibilityParts";
import { caseStudies } from "@/data/credibility";
import { industries } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Selected projects",
  description:
    "Documented Focus Group engagements across banking, government, education, telecommunications, energy and FMCG — each with the requirement, our approach and the outcome.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const groups = industries
    .map((ind) => ({
      industry: ind,
      studies: caseStudies.filter((c) => c.industry === ind.slug),
    }))
    .filter((g) => g.studies.length > 0);

  return (
    <Shell>
      <PageHero
        eyebrow="Delivery experience"
        title="Work we have delivered."
        description="Selected engagements from the group's delivery record. Each is presented as requirement, engineering response and documented outcome — the evidence behind the capabilities we claim."
        ctaLabel="Discuss a comparable requirement"
        ctaHref="/contact?intent=enterprise"
      />

      {groups.map((group, gi) => (
        <Section key={group.industry.slug} pad="medium" tone={gi % 2 === 1 ? "light-grey" : "light"}>
          <SiteContainer>
            <SectionHeader
              eyebrow={`Sector · ${String(gi + 1).padStart(2, "0")}`}
              title={group.industry.name}
            />
            <StaggerContainer className="grid-12 mt-10">
              {group.studies.map((study, i) => (
                <StaggerItem key={study.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                  <CaseCard study={study} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SiteContainer>
        </Section>
      ))}

      <Section pad="medium" tone="dark">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                tone="dark"
                eyebrow="Note on disclosure"
                title="What we publish — and what we don't"
                description="We publish what the group can evidence. Client names appear only where the relationship is documented; we do not publish budgets, delivery dates, user numbers or performance metrics that have not been verified."
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                tone="dark"
                title="Related"
                links={[
                  { label: "Client references", href: "/clients" },
                  { label: "Quality & ISO 9001:2015", href: "/quality" },
                  { label: "How we deliver", href: "/how-we-deliver" },
                  { label: "Credentials", href: "/credentials" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
