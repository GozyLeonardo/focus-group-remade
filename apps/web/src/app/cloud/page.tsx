import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard, DarkFeatureCard } from "@/components/ui/Cards";
import { cloudServices } from "@/data/content";

export const metadata: Metadata = pageMeta({
  title: "Cloud & hosting",
  description:
    "Cloud infrastructure on AWS and Azure, migration, backup, disaster recovery and enterprise application hosting, with ongoing support.",
  path: "/cloud",
});

export default function CloudPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Cloud & hosting"
        title="Cloud infrastructure, provisioned and supported."
        description="Cloud infrastructure on AWS and Azure, migration from on-premises, backup and disaster recovery, and enterprise application hosting — delivered with ongoing support."
      />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="Capabilities" title="What we do in the cloud" />
          <StaggerContainer className="grid-12 mt-12">
            {cloudServices.map((c, i) => (
              <StaggerItem key={c.title} index={i} className="col-span-4 md:col-span-4 lg:col-span-6">
                <StandardCard className="h-full">
                  <h3 className="t-h5 text-navy">{c.title}</h3>
                  <p className="t-body-sm text-slate mt-2">{c.desc}</p>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>
      <Section pad="medium" tone="dark">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader tone="dark" eyebrow="Vendor-agnostic" title="AWS and Azure, without the lock-in" description="We are not tied to a single cloud. We architect around the client's requirements and existing estate, not a vendor's roadmap." />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <DarkFeatureCard>
                <p className="t-eyebrow text-teal">Note</p>
                <p className="t-body-sm text-white/70 mt-2">
                  Specific service-level commitments (availability and hosting location) are
                  confirmed per engagement. Request the current terms with your enquiry.
                </p>
              </DarkFeatureCard>
            </div>
          </div>
        </SiteContainer>
      </Section>
      <Section pad="medium">
        <SiteContainer>
          <CrossLinks title="Related" links={[{ label: "Infrastructure pillar", href: "/solutions/infrastructure" }, { label: "InfraFocus", href: "/businesses/infrafocus" }, { label: "Enquire", href: "/contact" }]} />
        </SiteContainer>
      </Section>
    </Shell>
  );
}
