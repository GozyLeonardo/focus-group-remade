import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { TextLink } from "@/components/ui/Buttons";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { LeaderCard, OrgStat } from "@/components/site/CredibilityParts";
import { businesses, company, proof } from "@/data/content";
import { leaders } from "@/data/credibility";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "The group",
  description:
    "Focus Group Limited is a Nigerian ICT group operating through five specialist businesses — infrastructure, connectivity, software, IoT and product engineering — as one accountable organisation.",
  path: "/company",
});

export default function CompanyPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Corporate overview"
        title="One group. Five specialist businesses. One accountable partner."
        description="Focus Group Limited is a Nigerian ICT conglomerate. We bring infrastructure, connectivity, software, automation and smart systems together under one structure — so complex technology programmes are delivered, not merely supplied."
        ctaLabel="Discuss an enterprise requirement"
        ctaHref="/contact?intent=enterprise"
      />

      <Section pad="major">
        <SiteContainer>
          <RevealOnScroll className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7 flex flex-col gap-5">
              <SectionHeader eyebrow="Who we are" title="Built to own the problem" />
              <p className="t-body-lg text-slate">
                Focus Group was established in 2016 to bridge the digital divide for African
                organisations. A decade later, the group designs, supplies, builds and supports
                the technology that banks, governments, universities and enterprises depend on.
              </p>
              <p className="t-body text-slate">
                Our clients are enterprise and public-sector organisations whose technology
                cannot fail quietly: banks, regulators, government ministries, universities,
                energy operators and national businesses. We are structured so that a single
                requirement is met by the specialist business best placed to meet it, coordinated
                by a parent group that remains accountable for the outcome.
              </p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <StandardCard className="flex flex-col gap-6">
                <OrgStat label="Established" value={company.founded} />
                <OrgStat label="Company registration" value={company.rc} />
                <OrgStat label="Specialist businesses" value="Five" />
                <OrgStat label="Coverage" value="36 states and the FCT" />
                <a
                  href={company.phoneHref}
                  className="t-body-sm text-navy border-t border-divider pt-4 hover:text-teal transition-colors"
                >
                  {company.phoneDisplay} · {company.email}
                </a>
              </StandardCard>
            </div>
          </RevealOnScroll>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader
            eyebrow="Group structure"
            title="Specialist arms, integrated delivery"
            description="Each business owns deep capability in its domain. The parent group coordinates them so clients deal with one relationship, one commercial contract and one standard of delivery."
          />
          <StaggerContainer className="grid-12 mt-12">
            {businesses.map((b, i) => (
              <StaggerItem key={b.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-3">
                  <span className="t-eyebrow text-teal">{b.role}</span>
                  <h3 className="t-h5 text-navy">{b.name}</h3>
                  <p className="t-body-sm text-slate">{b.tagline}</p>
                  <div className="mt-auto pt-3">
                    <TextLink href={`/businesses/${b.slug}`}>About {b.name}</TextLink>
                  </div>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <p className="t-meta text-slate mt-8 max-w-2xl">
            Soft Solution Concept Limited is the group&rsquo;s software products business. It is an
            arm of Focus Group, not a separate competing brand.
          </p>
        </SiteContainer>
      </Section>

      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="Leadership"
            title="Accountable people, named"
            description="The group is led by a small executive team with direct responsibility for strategy, operations, finance, delivery and technical services."
          />
          <div className="grid-12 mt-12 gap-y-10">
            {leaders.map((l, i) => (
              <StaggerItem key={l.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-3">
                <LeaderCard leader={l} />
              </StaggerItem>
            ))}
            <div className="col-span-4 md:col-span-8 lg:col-span-3 flex items-end">
              <TextLink href="/leadership">Meet the leadership</TextLink>
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="dark">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                tone="dark"
                eyebrow="Where we work"
                title="Nigerian roots, international ambition"
                description={company.footprint}
              />
              <p className="t-body-sm text-white/60 mt-6 max-w-2xl">
                Head office in Lekki Phase 1, Lagos; offices in Wuse 2, Abuja and Obio/Akpor,
                Port Harcourt; remote presence in Accra, Ghana. Our vision is to be the ICT
                service company of choice, globally.
              </p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                tone="dark"
                title="Corporate evidence"
                links={[
                  { label: "Leadership", href: "/leadership" },
                  { label: "President's message", href: "/president" },
                  { label: "Quality & ISO 9001:2015", href: "/quality" },
                  { label: "Awards & recognition", href: "/awards" },
                  { label: "Corporate credentials", href: "/credentials" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium">
        <SiteContainer>
          <SectionHeader eyebrow="Proof" title="Experience you can examine" />
          <div className="grid-12 mt-10 gap-y-8">
            {[
              { t: "Selected projects", d: "Documented engagements across banking, government, education, energy and FMCG.", h: "/case-studies" },
              { t: "Client references", d: "Organisations the group serves across eight sectors.", h: "/clients" },
              { t: "Partner ecosystem", d: "Technology relationships with global OEMs and Nigerian operators.", h: "/partners" },
            ].map((x, i) => (
              <StaggerItem key={x.h} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <Link href={x.h} className="group block h-full rounded-[14px] border border-divider bg-light p-8 transition-colors hover:border-teal/50">
                  <h3 className="t-h5 text-navy group-hover:text-teal transition-colors">{x.t}</h3>
                  <p className="t-body-sm text-slate mt-2">{x.d}</p>
                </Link>
              </StaggerItem>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-6">
            {proof.map((p) => (
              <span key={p.label} className="t-meta text-slate">
                <strong className="text-navy">{p.value}{p.suffix ?? ""}</strong> {p.label}
              </span>
            ))}
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
