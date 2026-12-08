import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { AwardRow } from "@/components/site/CredibilityParts";
import { awards } from "@/data/credibility";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Awards & recognition",
  description:
    "Corporate and individual recognition of Focus Group and its leadership, from Nigeria's business press and industry bodies.",
  path: "/awards",
});

export default function AwardsPage() {
  const published = awards.filter((a) => a.status === "published");
  const corporate = published.filter((a) => a.kind !== "Individual recognition");
  const individual = published.filter((a) => a.kind === "Individual recognition");

  return (
    <Shell>
      <PageHero
        eyebrow="Recognition"
        title="Recognised by the people who watch this market."
        description="Recognition from Nigeria's business press and industry bodies — for the group and for its leadership. We list what we can source, and distinguish corporate awards from individual and editorial recognition."
        ctaLabel="Request corporate information"
        ctaHref="/contact?intent=credentials"
      />

      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="Corporate recognition" title="The group" />
          <ul className="mt-8 border-t border-divider">
            {corporate.map((a) => (
              <AwardRow key={`${a.year}-${a.title}`} award={a} />
            ))}
          </ul>
        </SiteContainer>
      </Section>

      {individual.length > 0 && (
        <Section pad="medium" tone="light-grey">
          <SiteContainer>
            <SectionHeader
              eyebrow="Individual recognition"
              title="Leadership"
              description="Recognition of the President / CEO. Individual recognition is distinct from corporate awards."
            />
            <ul className="mt-8 border-t border-divider">
              {individual.map((a) => (
                <AwardRow key={`${a.year}-${a.title}`} award={a} />
              ))}
            </ul>
          </SiteContainer>
        </Section>
      )}

      <Section pad="medium">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                eyebrow="Accuracy"
                title="A note on recognition"
                description="Additional recognition referenced in earlier company material is being verified before publication. We do not publish award categories, citations or dates we cannot source."
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                title="Related"
                links={[
                  { label: "Leadership", href: "/leadership" },
                  { label: "The group", href: "/company" },
                  { label: "Selected projects", href: "/case-studies" },
                  { label: "Quality & ISO 9001:2015", href: "/quality" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
