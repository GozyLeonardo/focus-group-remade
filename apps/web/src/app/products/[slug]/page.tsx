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
import { products, businesses } from "@/data/content";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return pageMeta({ title: "Product", description: "Focus Group product.", path: `/products/${slug}`, noindex: true });
  return pageMeta({ title: p.name, description: p.desc, path: `/products/${slug}` });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const owner = businesses.find((b) => b.slug === p.owner);
  const others = products.filter((x) => x.slug !== p.slug && x.owner === p.owner);

  return (
    <Shell>
      <PageHero eyebrow="Product" title={p.name} description={p.desc}
        ctaLabel="Request a demo" />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="Modules" title={`Inside ${p.name}`} description={p.tagline} />
          <StaggerContainer className="grid-12 mt-12">
            {p.modules.map((m, i) => (
              <StaggerItem key={m} index={i} className="col-span-2 md:col-span-2 lg:col-span-3">
                <div className="card">
                  <p className="t-body-sm text-navy font-semibold">{m}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
          {p.deployment && <p className="t-meta text-slate mt-8">Deployment: {p.deployment}</p>}
          {p.note && <p className="t-body-sm text-slate mt-3 max-w-2xl">{p.note}</p>}
        </SiteContainer>
      </Section>
      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              {owner && (
                <>
                  <p className="t-eyebrow text-slate mb-3">Built by</p>
                  <TextLink href={`/businesses/${owner.slug}`}>{owner.name}</TextLink>
                </>
              )}
            </div>
            {others.length > 0 && (
              <div className="col-span-4 md:col-span-8 lg:col-span-4">
                <p className="t-eyebrow text-slate mb-3">More products</p>
                <ul className="flex flex-col gap-2">
                  {others.map((o) => (
                    <li key={o.slug}><TextLink href={`/products/${o.slug}`}>{o.name}</TextLink></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              <CrossLinks title="Related" links={[{ label: "All products", href: "/products" }, { label: "Bespoke software", href: "/bespoke" }]} />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
