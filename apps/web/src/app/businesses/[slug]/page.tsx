import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/Shell";
import { pageMeta } from "@/lib/seo";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard } from "@/components/ui/Cards";
import { TextLink } from "@/components/ui/Buttons";
import { businesses, products } from "@/data/content";

export function generateStaticParams() {
  return businesses.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = businesses.find((x) => x.slug === slug);
  if (!b) return pageMeta({ title: "Business", description: "Focus Group specialist business.", path: `/businesses/${slug}`, noindex: true });
  return pageMeta({ title: b.name, description: b.desc, path: `/businesses/${slug}` });
}

export default async function BusinessPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = businesses.find((x) => x.slug === slug);
  if (!b) notFound();
  const bProducts = products.filter((p) => b.products?.includes(p.slug));

  return (
    <Shell>
      <PageHero eyebrow={b.role} title={b.name} description={b.desc}
        ctaLabel={`Enquire about ${b.name}`} />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="Capabilities" title={`What ${b.name} delivers`} />
          <StaggerContainer className="grid-12 mt-12">
            {b.capabilities.map((c, i) => (
              <StaggerItem key={c.title} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full">
                  <h3 className="t-h5 text-navy">{c.title}</h3>
                  <p className="t-body-sm text-slate mt-2">{c.desc}</p>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>

      {(b.technology || bProducts.length > 0 || b.note) && (
        <Section pad="medium" tone="light-grey">
          <SiteContainer>
            <div className="grid-12 gap-y-10">
              {b.technology && (
                <div className="col-span-4 md:col-span-8 lg:col-span-4">
                  <p className="t-eyebrow text-slate mb-3">Technology alignment</p>
                  <ul className="flex flex-wrap gap-2">
                    {b.technology.map((t) => (
                      <li key={t} className="t-meta text-navy border border-divider bg-white rounded-full px-3 py-1">{t}</li>
                    ))}
                  </ul>
                </div>
              )}
              {bProducts.length > 0 && (
                <div className="col-span-4 md:col-span-8 lg:col-span-4">
                  <p className="t-eyebrow text-slate mb-3">Products</p>
                  <ul className="flex flex-col gap-2">
                    {bProducts.map((p) => (
                      <li key={p.slug}><TextLink href={`/products/${p.slug}`}>{p.name}</TextLink></li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="col-span-4 md:col-span-8 lg:col-span-4">
                <CrossLinks
                  title="Explore the group"
                  links={[
                    { label: "All businesses", href: "/businesses" },
                    { label: "Solution portfolio", href: "/solutions" },
                    { label: "Industries", href: "/industries" },
                  ]}
                />
              </div>
            </div>
            {b.note && <p className="t-meta text-slate mt-8 max-w-2xl">{b.note}</p>}
          </SiteContainer>
        </Section>
      )}
    </Shell>
  );
}
