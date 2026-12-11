import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail } from "lucide-react";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { StandardCard } from "@/components/ui/Cards";
import { vacancies, vacancySlugs, academy } from "@/data/careers";
import { company } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return vacancySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const role = vacancies.find((v) => v.slug === slug);
  if (!role) {
    return pageMeta({ title: "Role", description: "Focus Group Limited careers.", path: `/careers/${slug}`, noindex: true });
  }
  return pageMeta({
    title: `${role.title} — Careers`,
    description: role.summary,
    path: `/careers/${slug}`,
  });
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 t-body text-slate">
          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function RolePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const role = vacancies.find((v) => v.slug === slug);
  if (!role) notFound();

  const applyHref = `mailto:${company.recruitmentEmail}?subject=${encodeURIComponent(`Application — ${role.title}`)}`;
  const facts = [
    { label: "Business", value: role.unit },
    ...(role.department ? [{ label: "Department", value: role.department }] : []),
    { label: "Location", value: role.location },
    { label: "Type", value: role.type },
    { label: "Experience", value: role.level },
    { label: "Qualification", value: role.qualification },
  ];

  return (
    <Shell>
      <PageHero
        eyebrow={`Careers · ${role.unit}`}
        title={role.title}
        description={role.summary}
        ctaLabel="Apply now"
        ctaHref={applyHref}
      />

      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2 className="t-h3 text-navy">About the role</h2>
              <p className="t-body-lg text-slate mt-5">{role.purpose}</p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <StandardCard className="h-full">
                <h2 className="t-h5 text-navy">Role facts</h2>
                <dl className="mt-5 space-y-4">
                  {facts.map((f) => (
                    <div key={f.label}>
                      <dt className="t-eyebrow text-slate">{f.label}</dt>
                      <dd className="t-body-sm text-navy mt-1">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </StandardCard>
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <h2 className="t-h3 text-navy">Key responsibilities</h2>
          <div className="mt-8 grid-12 gap-y-10 gap-x-8">
            {role.responsibilities.map((group, i) => (
              <div key={group.heading} className="col-span-4 md:col-span-8 lg:col-span-6">
                <h3 className="t-h5 text-navy flex items-baseline gap-3">
                  <span className="t-meta text-teal tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {group.heading}
                </h3>
                <div className="mt-4">
                  <BulletList items={group.items} />
                </div>
              </div>
            ))}
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium">
        <SiteContainer>
          <div className="grid-12 gap-y-10 gap-x-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <h2 className="t-h3 text-navy">Qualifications and experience</h2>
              <div className="mt-6">
                <BulletList items={role.qualifications} />
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <h2 className="t-h3 text-navy">Technical skills</h2>
              <div className="mt-6">
                <BulletList items={role.skills} />
              </div>
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <div className="grid-12 gap-y-10 gap-x-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <h2 className="t-h3 text-navy">Certifications</h2>
              <p className="t-body text-slate mt-4">
                Candidates with any of the following will have an added advantage.
              </p>
              <div className="mt-6">
                <BulletList items={role.certifications} />
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <h2 className="t-h3 text-navy">How you work</h2>
              <div className="mt-6">
                <BulletList items={role.behaviours} />
              </div>
            </div>
          </div>
        </SiteContainer>
      </Section>

      {role.offers && (
        <Section pad="medium">
          <SiteContainer>
            <h2 className="t-h3 text-navy">What the Academy offers</h2>
            <div className="mt-6 max-w-3xl">
              <BulletList items={role.offers} />
            </div>
          </SiteContainer>
        </Section>
      )}

      <Section pad="medium" tone="dark">
        <SiteContainer>
          <div className="grid-12 gap-y-8 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2 className="t-h3 text-white">How to apply</h2>
              <p className="t-body text-white/70 mt-4 max-w-2xl">
                {role.offers ? academy.application : "Submit your updated CV, stating the role you are applying for."}
              </p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:justify-self-end">
              <a
                href={applyHref}
                className="inline-flex max-w-full items-center gap-3 rounded-lg bg-brand-green px-6 py-3 text-left font-semibold text-deep transition-opacity hover:opacity-90"
              >
                <Mail size={18} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
                <span className="break-all">{company.recruitmentEmail}</span>
              </a>
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium">
        <SiteContainer>
          <div className="grid-12 gap-y-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <Link href="/careers" className="inline-flex min-h-[40px] items-center gap-2 t-body-sm font-semibold text-navy hover:text-teal">
                <ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
                All open positions
              </Link>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                title="Related"
                links={[
                  { label: "Careers", href: "/careers" },
                  { label: "The group", href: "/company" },
                  { label: "Locations", href: "/locations" },
                  { label: "Contact us", href: "/contact" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
