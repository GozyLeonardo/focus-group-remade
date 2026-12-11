import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { PrimaryButton } from "@/components/ui/Buttons";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { vacancies, academy } from "@/data/careers";
import { businesses, company } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Careers",
  description:
    "Careers at Focus Group Limited — join an integrated Nigerian ICT group, or apply to the Focus Group Academy graduate programme in RMS and Network Engineering.",
  path: "/careers",
});

const values = [
  { title: "Ownership", body: "We own the problem — from the first workshop to the support that follows go-live." },
  { title: "Craft", body: "Technical depth across infrastructure, software, security and smart systems, delivered to a measurable standard." },
  { title: "Reach", body: "Work that touches banks, government, universities and national businesses across Nigeria and beyond." },
];

export default function CareersPage() {
  const applyHref = `mailto:${company.recruitmentEmail}?subject=${encodeURIComponent("Application — Focus Group careers")}`;

  return (
    <Shell>
      <PageHero
        eyebrow="Careers"
        title="Build Africa's digital future with us."
        description="Focus Group is an integrated Nigerian ICT group. Join a team that designs, delivers and supports the technology running modern organisations."
      />

      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <SectionHeader
                eyebrow="Why Focus Group"
                title="Five businesses, one accountable team"
                description={`${company.mission}`}
              />
              <p className="t-body text-slate mt-6">
                Our specialist businesses — {businesses.map((b) => b.name).join(", ")} — work as
                one body. A career here means exposure to the full range of enterprise and
                public-sector technology, not a single silo.
              </p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <StaggerContainer className="grid-12 gap-y-6">
                {values.map((v, i) => (
                  <StaggerItem key={v.title} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                    <StandardCard className="h-full">
                      <h3 className="t-h5 text-navy">{v.title}</h3>
                      <p className="t-body-sm text-slate mt-2">{v.body}</p>
                    </StandardCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader
            eyebrow="Open positions"
            title="Current vacancies"
            description={`${vacancies.length} roles are open across the group and the Focus Group Academy. Each listing sets out the responsibilities, requirements and certifications we look for.`}
          />
          <div className="mt-10">
            <StaggerContainer className="grid-12 gap-y-6">
              {vacancies.map((v, i) => (
                <StaggerItem key={v.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-6">
                  <Link
                    href={`/careers/${v.slug}`}
                    className="group flex h-full flex-col rounded-[14px] border border-divider bg-white p-7 transition-colors hover:border-teal/50"
                  >
                    <span className="t-eyebrow text-teal">{v.type}</span>
                    <h3 className="t-h5 text-navy mt-3 group-hover:text-teal transition-colors">
                      {v.title}
                    </h3>
                    <p className="t-meta text-slate mt-1">
                      {v.unit} · {v.location}
                    </p>
                    <p className="t-body-sm text-slate mt-3">{v.summary}</p>
                    <p className="t-meta text-slate mt-4">{v.level}</p>
                    <span className="mt-auto pt-5 inline-flex items-center gap-2 t-body-sm font-semibold text-navy">
                      View role
                      <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <SectionHeader
                eyebrow={academy.name}
                title="Training the next generation of ICT professionals"
                description={academy.about}
              />
              <p className="t-body text-slate mt-5">{academy.seeking}</p>
              <p className="t-body text-slate mt-4">{academy.path}</p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="rounded-[14px] border border-divider bg-light p-7">
                <h3 className="t-h5 text-navy">What the Academy offers</h3>
                <ul className="mt-4 space-y-3">
                  {academy.offers.map((item) => (
                    <li key={item} className="flex gap-3 t-body-sm text-slate">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="dark">
        <SiteContainer>
          <div className="grid-12 gap-y-8 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2 className="t-h3 text-white">How to apply</h2>
              <p className="t-body text-white/70 mt-4 max-w-2xl">
                Submit your updated CV by email, stating the role you are applying for.
                Academy applicants should mark their preferred area of interest — RMS or
                Network Engineering.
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
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                eyebrow="How we hire"
                title="A clear, respectful process"
                description="Applications are reviewed against the published requirements for each role. Shortlisted candidates are contacted directly using the details in their CV."
              />
              <div className="mt-6">
                <PrimaryButton href="/contact">Ask about a role</PrimaryButton>
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                title="Related"
                links={[
                  { label: "The group", href: "/company" },
                  { label: "Leadership", href: "/leadership" },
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
