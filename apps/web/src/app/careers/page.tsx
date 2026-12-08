import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { PrimaryButton } from "@/components/ui/Buttons";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { vacancies } from "@/data/careers";
import { businesses, company } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Careers",
  description:
    "Careers at Focus Group Limited — join an integrated Nigerian ICT group building Africa's digital future across five specialist businesses.",
  path: "/careers",
});

const values = [
  { title: "Ownership", body: "We own the problem — from the first workshop to the support that follows go-live." },
  { title: "Craft", body: "Technical depth across infrastructure, software, security and smart systems, delivered to a measurable standard." },
  { title: "Reach", body: "Work that touches banks, government, universities and national businesses across Nigeria and beyond." },
];

export default function CareersPage() {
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
            description="Open roles are listed here with their requirements and the application route."
          />
          <div className="mt-10">
            {vacancies.length === 0 ? (
              <div className="rounded-[14px] border border-dashed border-divider bg-white p-10 text-center">
                <h3 className="t-h5 text-navy">No open positions right now</h3>
                <p className="t-body-sm text-slate mt-2 max-w-md mx-auto">
                  We are not advertising vacancies at the moment. Check back soon, or send a
                  general enquiry and we will keep your details on file.
                </p>
                <div className="mt-6">
                  <PrimaryButton href="/contact">Contact us</PrimaryButton>
                </div>
              </div>
            ) : (
              <StaggerContainer className="grid-12">
                {vacancies.map((v, i) => (
                  <StaggerItem key={v.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-6">
                    <StandardCard className="h-full flex flex-col gap-3">
                      <span className="t-eyebrow text-teal">{v.type}</span>
                      <h3 className="t-h5 text-navy">{v.title}</h3>
                      <p className="t-meta text-slate">{v.location}</p>
                      <p className="t-body-sm text-slate">{v.summary}</p>
                    </StandardCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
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
                description="When a role is open, candidates complete a short eligibility screen before the full application, so your time is respected and every application is reviewed."
              />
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
