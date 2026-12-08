import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { CredentialCard } from "@/components/site/CredibilityParts";
import { credentials } from "@/data/credibility";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Corporate credentials",
  description:
    "Request Focus Group's corporate profile, capability statement, quality documentation, registration information and certification for procurement and due diligence.",
  path: "/credentials",
});

export default function CredentialsPage() {
  const categories = Array.from(new Set(credentials.map((c) => c.category)));

  return (
    <Shell>
      <PageHero
        eyebrow="Corporate credentials"
        title="The evidence a procurement team needs."
        description="Corporate profile, capability statement, quality documentation, registration information and certification — released to verified clients, partners and procurement teams on request."
        ctaLabel="Request corporate information"
        ctaHref="/contact?intent=credentials"
      />

      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="Evidence library"
            title="Documents available on request"
            description="These documents are not publicly downloadable. Each request is routed to the team responsible, so that confidential material reaches the right recipient."
          />

          <div className="mt-12 flex flex-col gap-12">
            {categories.map((cat) => {
              const docs = credentials.filter((c) => c.category === cat);
              return (
                <div key={cat}>
                  <p className="t-eyebrow text-slate mb-5">{cat}</p>
                  <StaggerContainer className="grid-12">
                    {docs.map((d, i) => (
                      <StaggerItem key={d.slug} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                        <CredentialCard doc={d} />
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              );
            })}
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                eyebrow="How it works"
                title="Controlled release"
                description="Documents are released in line with confidentiality obligations. Certification and registration details are provided to verified requesters; some material may require a non-disclosure agreement."
              />
              <ol className="mt-8 flex flex-col gap-4">
                {[
                  "Submit a credentials request with your organisation and purpose.",
                  "We confirm the recipient and the document required.",
                  "Approved documents are released directly by the relevant team.",
                ].map((step, i) => (
                  <li key={step} className="flex gap-4 t-body text-slate">
                    <span className="t-meta text-teal pt-1">{String(i + 1).padStart(2, "0")}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                title="Related"
                links={[
                  { label: "Quality & ISO 9001:2015", href: "/quality" },
                  { label: "Leadership", href: "/leadership" },
                  { label: "The group", href: "/company" },
                  { label: "Awards & recognition", href: "/awards" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
