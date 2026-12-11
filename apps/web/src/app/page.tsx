import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/Shell";
import { PillarIcon } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader, Eyebrow, DisplayHeading } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { PrimaryButton, TextLink } from "@/components/ui/Buttons";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { Marquee } from "@/components/site/Marquee";
import { company, proof, pillars, businesses, industries } from "@/data/content";
import { caseStudies, partners, certification, awards } from "@/data/credibility";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Focus Group Limited — Engineering Africa's digital future",
    description:
      "Focus Group Limited is a Nigerian ICT group delivering managed services, infrastructure, software, security, automation and AI through five specialist businesses.",
    path: "/",
  }),
  title: { absolute: "Focus Group Limited — Engineering Africa's digital future" },
};

export default function Home() {
  const featured = caseStudies.slice(0, 3);
  const publishedAwards = awards.filter((a) => a.status === "published");

  return (
    <Shell>
      {/* Hero */}
      <section className="relative bg-deep text-white">
        <div className="container-x flex min-h-[88vh] flex-col justify-center py-24">
          <div className="hero-enter flex max-w-3xl flex-col gap-7">
            <Eyebrow tone="white">Focus Group Limited · Est. {company.founded}</Eyebrow>
            <DisplayHeading level="display-1" className="text-white">
              We own the problem.
            </DisplayHeading>
            <span className="h-[3px] w-16 rounded-full bg-brand-green" aria-hidden="true" />
            <p className="t-body-lg text-white/70 max-w-2xl">
              An integrated Nigerian ICT group. Infrastructure, connectivity, software,
              automation and smart systems — delivered by five specialist businesses as one
              accountable partner for enterprise and public-sector organisations.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <PrimaryButton href="/company" className="btn-light">Meet the group</PrimaryButton>
              <Link href="/solutions" className="text-link text-link--on-dark">
                <span>Explore capabilities</span>
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {proof.map((p) => (
              <div key={p.label}>
                <p className="t-display-2 text-white">{p.value}{p.suffix ?? ""}</p>
                <p className="t-meta text-white/60 mt-1">{p.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* Group overview */}
      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <SectionHeader
                eyebrow="One group"
                title="Five specialist businesses. One accountable partner."
              />
              <p className="t-body text-slate mt-6">
                {company.mission}
              </p>
              <p className="t-body-sm text-slate mt-4">
                Our clients are banks, regulators, government ministries, universities,
                energy operators and national businesses — organisations whose technology
                cannot fail quietly. The parent group coordinates five specialist arms so a
                single requirement is met by the business best placed to deliver it.
              </p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <StaggerContainer className="grid-12 gap-y-6">
                {businesses.map((b, i) => (
                  <StaggerItem key={b.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                    <Link
                      href={`/businesses/${b.slug}`}
                      className="group block h-full rounded-[14px] border border-divider bg-light p-6 transition-colors hover:border-teal/50"
                    >
                      <span className="t-eyebrow text-teal">{b.role}</span>
                      <h3 className="t-h5 text-navy mt-2 group-hover:text-teal transition-colors">{b.name}</h3>
                      <p className="t-body-sm text-slate mt-2">{b.tagline}</p>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </SiteContainer>
      </Section>

      {/* Capabilities */}
      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader
            eyebrow="MISSAB+"
            title="Six capabilities, with AI embedded across them"
            description="Managed services, infrastructure, software, security, automation and bespoke solutions — delivered through one integrated group."
          />
          <StaggerContainer className="grid-12 mt-12">
            {pillars.map((p, i) => (
              <StaggerItem key={p.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-3">
                  <div className="text-teal"><PillarIcon name={p.icon} /></div>
                  <h3 className="t-h5 text-navy">{p.name}</h3>
                  <p className="t-body-sm text-slate">{p.short}</p>
                  <div className="mt-auto pt-3">
                    <TextLink href={`/solutions/${p.slug}`}>Explore</TextLink>
                  </div>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>

      {/* Industries */}
      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="Industries"
            title="Where our clients operate"
            description="Deep operating knowledge across the sectors that power Nigeria and West Africa."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="rounded-full border border-divider bg-white px-4 py-2 t-body-sm text-navy transition-colors hover:border-teal hover:text-teal"
              >
                {ind.name}
              </Link>
            ))}
          </div>
        </SiteContainer>
      </Section>

      {/* Selected work */}
      <Section pad="medium" tone="dark">
        <SiteContainer>
          <SectionHeader
            tone="dark"
            eyebrow="Delivery experience"
            title="Work we have delivered"
            description="A sample of the group's engagements, each presented as requirement, response and outcome."
          />
          <StaggerContainer className="grid-12 mt-12">
            {featured.map((c, i) => (
              <StaggerItem key={c.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <Link
                  href={`/case-studies/${c.slug}`}
                  className="group flex h-full flex-col gap-3 rounded-[14px] border border-white/10 bg-white/5 p-6 transition-colors hover:border-teal/60"
                >
                  <span className="t-meta text-white/50">{c.sectorLabel}</span>
                  <h3 className="t-h5 text-white">{c.client}</h3>
                  <p className="t-body-sm text-white/70">{c.challenge}</p>
                  <span className="mt-auto pt-3 t-body-sm text-teal">{c.outcome}</span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <div className="mt-10">
            <TextLink href="/case-studies" onDark>View all case studies</TextLink>
          </div>
        </SiteContainer>
      </Section>

      {/* Quality & partners */}
      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <SectionHeader
                eyebrow="Credibility"
                title={certification.standard}
                description={certification.statement}
              />
              <div className="mt-6 flex flex-wrap gap-4">
                {publishedAwards.map((a) => (
                  <span key={`${a.year}-${a.title}`} className="rounded-lg border border-divider bg-light px-4 py-3 t-body-sm text-navy">
                    <strong>{a.title}</strong>
                    <span className="block t-meta text-slate">{a.awardingBody} · {a.year}</span>
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <TextLink href="/quality">Quality & ISO 9001:2015</TextLink>
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <SectionHeader
                eyebrow="Partnerships"
                title="Working with global technology"
                description="Relationships across infrastructure, networking, software and security vendors, plus Nigerian telecommunications operators."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                {partners.filter((p) => p.status === "published").map((p) => (
                  <span key={p.name} className="rounded-lg border border-divider bg-white px-4 py-2 t-body-sm text-navy">{p.name}</span>
                ))}
              </div>
              <div className="mt-6">
                <TextLink href="/partners">Explore the partner ecosystem</TextLink>
              </div>
            </div>
          </div>
        </SiteContainer>
      </Section>

      {/* CTA */}
      <Section pad="medium" tone="dark">
        <SiteContainer>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <SectionHeader
                tone="dark"
                eyebrow="Engage"
                title="Let's build what's next."
                description="Discuss an enterprise requirement, a public-sector programme or a technology partnership."
              />
            </div>
            <PrimaryButton href="/contact" className="btn-light shrink-0">Start a conversation</PrimaryButton>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
