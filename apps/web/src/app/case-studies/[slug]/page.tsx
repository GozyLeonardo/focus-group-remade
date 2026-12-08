import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { TextLink } from "@/components/ui/Buttons";
import { caseStudies } from "@/data/credibility";
import { businesses, industries, pillars } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return pageMeta({ title: "Case study", description: "Focus Group delivery experience.", path: `/case-studies/${slug}`, noindex: true });
  return pageMeta({
    title: `${study.client} — ${study.title}`,
    description: `${study.challenge} ${study.outcome}`,
    path: `/case-studies/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const industry = industries.find((i) => i.slug === study.industry);
  const relatedPillars = pillars.filter((p) => study.capabilities.includes(p.slug));
  const relatedBusinesses = businesses.filter((b) => study.businesses.includes(b.slug));
  const more = caseStudies.filter((c) => c.slug !== study.slug && c.industry === study.industry).slice(0, 2);

  const sections = [
    { label: "The requirement", body: study.challenge },
    { label: "Our understanding", body: study.approach },
    { label: "Engineering response", body: study.solution },
    { label: "Documented outcome", body: study.outcome },
  ];

  return (
    <Shell>
      <PageHero
        eyebrow={`${study.sectorLabel}`}
        title={study.title}
        description={`${study.client} — ${study.discipline}.`}
        ctaLabel="Discuss a comparable requirement"
        ctaHref="/contact?intent=enterprise"
      />

      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-12">
            <div className="col-span-4 md:col-span-8 lg:col-span-8 flex flex-col gap-10">
              {sections.map((s, i) => (
                <div key={s.label} className="flex flex-col gap-3">
                  <span className="t-eyebrow text-teal">{String(i + 1).padStart(2, "0")} · {s.label}</span>
                  <p className={i === 0 ? "t-h4 text-navy" : "t-body-lg text-slate"}>{s.body}</p>
                </div>
              ))}

              <div className="rounded-[14px] border border-divider bg-light p-8">
                <p className="t-eyebrow text-slate">Engagement profile</p>
                <dl className="mt-4 grid grid-cols-2 gap-6">
                  <div>
                    <dt className="t-meta text-slate">Client</dt>
                    <dd className="t-body-sm text-navy mt-1">{study.client}</dd>
                  </div>
                  <div>
                    <dt className="t-meta text-slate">Sector</dt>
                    <dd className="t-body-sm text-navy mt-1">{industry?.name ?? study.sectorLabel}</dd>
                  </div>
                  <div>
                    <dt className="t-meta text-slate">Discipline</dt>
                    <dd className="t-body-sm text-navy mt-1">{study.discipline}</dd>
                  </div>
                  <div>
                    <dt className="t-meta text-slate">Delivered by</dt>
                    <dd className="t-body-sm text-navy mt-1">{relatedBusinesses.map((b) => b.name).join(", ")}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <p className="t-eyebrow text-slate">Capabilities applied</p>
                <ul className="flex flex-wrap gap-2 mt-3">
                  {relatedPillars.map((p) => (
                    <li key={p.slug}>
                      <a href={`/solutions/${p.slug}`} className="t-meta text-navy border border-divider bg-white rounded-full px-3 py-1 hover:border-teal transition-colors">
                        {p.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="col-span-4 md:col-span-8 lg:col-span-4 flex flex-col gap-6">
              <CrossLinks
                title="Delivered by"
                links={relatedBusinesses.map((b) => ({ label: b.name, href: `/businesses/${b.slug}`, note: b.tagline }))}
              />
              {industry && (
                <CrossLinks
                  title="Sector"
                  links={[{ label: industry.name, href: `/industries/${industry.slug}`, note: "Industry solutions" }]}
                />
              )}
              <CrossLinks
                title="Next"
                links={[
                  { label: "All case studies", href: "/case-studies" },
                  { label: "Client references", href: "/clients" },
                  { label: "Speak to Focus Group", href: "/contact?intent=enterprise" },
                ]}
              />
            </aside>
          </div>
        </SiteContainer>
      </Section>

      {more.length > 0 && (
        <Section pad="medium" tone="light-grey">
          <SiteContainer>
            <SectionHeader eyebrow="More in this sector" title="Related engagements" />
            <div className="grid-12 mt-10 gap-6">
              {more.map((m) => (
                <div key={m.slug} className="col-span-4 md:col-span-4 lg:col-span-6">
                  <StandardCard className="h-full flex flex-col gap-2">
                    <span className="t-eyebrow text-teal">{m.sectorLabel}</span>
                    <h3 className="t-h5 text-navy">{m.client}</h3>
                    <p className="t-body-sm text-slate">{m.outcome}</p>
                    <div className="mt-auto pt-3">
                      <TextLink href={`/case-studies/${m.slug}`}>Read the case study</TextLink>
                    </div>
                  </StandardCard>
                </div>
              ))}
            </div>
          </SiteContainer>
        </Section>
      )}
    </Shell>
  );
}
