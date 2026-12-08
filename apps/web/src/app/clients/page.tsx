import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { RevealOnScroll } from "@/components/ui/Motion";
import { clientReferences } from "@/data/credibility";
import { industries } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Client references",
  description:
    "Organisations Focus Group serves across pensions, banking, regulation, education, asset management, real estate, energy and media.",
  path: "/clients",
});

export default function ClientsPage() {
  const groups = industries
    .map((ind) => ({
      industry: ind,
      clients: clientReferences.filter((c) => c.industry === ind.slug),
    }))
    .filter((g) => g.clients.length > 0);

  return (
    <Shell>
      <PageHero
        eyebrow="Client references"
        title="Trusted with systems that cannot fail quietly."
        description="Focus Group works with organisations where technology carries real operational and regulatory consequence — banks, regulators, universities, energy operators and national businesses."
        ctaLabel="Request references"
        ctaHref="/contact?intent=credentials"
      />

      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="Selected organisations"
            title="Who we serve"
            description="Grouped by sector. These are organisations the group has served or continues to serve; individual project detail is available in our case studies or on request."
          />
          <div className="mt-12 flex flex-col">
            {groups.map((g, gi) => (
              <RevealOnScroll key={g.industry.slug}>
                <div className={`grid-12 gap-y-4 py-10 ${gi !== 0 ? "border-t border-divider" : ""}`}>
                  <div className="col-span-4 md:col-span-4 lg:col-span-4">
                    <p className="t-eyebrow text-teal">{String(gi + 1).padStart(2, "0")} · Sector</p>
                    <h2 className="t-h4 text-navy mt-2">{g.industry.name}</h2>
                  </div>
                  <ul className="col-span-4 md:col-span-8 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                    {g.clients.map((c) => (
                      <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-divider/60 py-2">
                        <span className="t-body text-navy">{c.name}</span>
                        <span className="t-meta text-slate shrink-0">{c.sectorLabel}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            ))}
          </div>
          <p className="t-meta text-slate mt-10 max-w-2xl">
            Other organisations across these sectors are served by the group and are not listed
            individually. Client names are shown as references only; no endorsement, sponsorship
            or testimonial is implied.
          </p>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                eyebrow="Evidence"
                title="See the work behind the references"
                description="Each reference is backed by a documented engagement. Read the requirement, our approach and the outcome."
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                title="Related"
                links={[
                  { label: "Selected projects", href: "/case-studies" },
                  { label: "Partner ecosystem", href: "/partners" },
                  { label: "Quality & ISO 9001:2015", href: "/quality" },
                  { label: "Request corporate information", href: "/contact?intent=credentials" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
