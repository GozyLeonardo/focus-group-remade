import type { Metadata } from "next";
import { Suspense } from "react";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { EnquiryIntents } from "@/components/site/EnquiryIntents";
import { company } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  description:
    "Contact Focus Group about an enterprise requirement, government engagement, technology partnership or corporate credentials request.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation."
        description="Speak to Focus Group about an enterprise requirement, a public-sector programme, a technology partnership or corporate due diligence. Your enquiry is routed to the team responsible."
      />

      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-12">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                eyebrow="Enquiry"
                title="Choose the right route"
                description="Different enquiries reach different teams. Selecting the right one gets you a faster, more useful answer."
              />
              <div className="mt-8">
                <Suspense fallback={<div className="h-64" />}>
                  <EnquiryIntents emailFallback={company.email} />
                </Suspense>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <SectionHeader eyebrow="Direct" title="Talk to us" />
              <div className="mt-6 flex flex-col gap-3">
                <a href={company.phoneHref} className="t-h5 text-navy hover:text-teal transition-colors">
                  {company.phoneDisplay}
                </a>
                <a href={`mailto:${company.email}`} className="t-body text-slate hover:text-navy transition-colors">
                  {company.email}
                </a>
                <p className="t-meta text-slate">Mon–Fri · 09:00–18:00 WAT</p>
              </div>

              <div className="mt-10">
                <p className="t-eyebrow text-slate mb-4">Offices</p>
                <div className="flex flex-col gap-4">
                  {company.offices.map((o) => (
                    <StandardCard key={o.city}>
                      <span className="t-eyebrow text-teal">{o.role}</span>
                      <h3 className="t-h5 text-navy mt-1">{o.city}</h3>
                      <p className="t-body-sm text-slate mt-2">
                        {o.lines.map((l) => (
                          <span key={l} className="block">{l}</span>
                        ))}
                      </p>
                    </StandardCard>
                  ))}
                </div>
                <p className="t-meta text-slate mt-6">{company.footprint}</p>
              </div>
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
