import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/Shell";
import { pageMeta } from "@/lib/seo";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { TextLink } from "@/components/ui/Buttons";
import { industries, businesses } from "@/data/content";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((x) => x.slug === slug);
  if (!ind) return pageMeta({ title: "Industry", description: "Focus Group industry solutions.", path: `/industries/${slug}`, noindex: true });
  return pageMeta({ title: ind.name, description: ind.desc, path: `/industries/${slug}` });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = industries.find((x) => x.slug === slug);
  if (!ind) notFound();

  return (
    <Shell>
      <PageHero eyebrow="Industry" title={ind.name} description={ind.desc} />
      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-8">
              <SectionHeader eyebrow="How Focus Group serves this sector" title={`${ind.name}, served end to end`} />
              <p className="t-body-lg text-slate mt-6">
                Organisations in this sector draw on the group's full range of capabilities —
                infrastructure, connectivity, software, automation and smart systems —
                coordinated by one accountable partner and tuned to the operating reality
                of the industry.
              </p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              <CrossLinks
                title="Capabilities"
                links={[
                  { label: "Solution portfolio", href: "/solutions" },
                  { label: "Products", href: "/products" },
                  { label: "All industries", href: "/industries" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader eyebrow="Specialist arms" title="The businesses that deliver" />
          <div className="grid-12 mt-10 gap-y-6">
            {businesses.map((b) => (
              <div key={b.slug} className="col-span-4 md:col-span-4 lg:col-span-4 flex flex-col gap-1">
                <span className="t-eyebrow text-teal">{b.role}</span>
                <TextLink href={`/businesses/${b.slug}`}>{b.name}</TextLink>
              </div>
            ))}
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
