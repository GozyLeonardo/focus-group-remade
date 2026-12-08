import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { StandardCard } from "@/components/ui/Cards";
import { businesses } from "@/data/content";

export const metadata: Metadata = pageMeta({
  title: "Smart systems & IoT",
  description:
    "Smart buildings, utility metering, power management, smart parking and remote grid monitoring from SmartFocus.",
  path: "/smart-systems",
});

export default function SmartSystemsPage() {
  const smart = businesses.find((b) => b.slug === "smartfocus")!;
  return (
    <Shell>
      <PageHero
        eyebrow="Smart systems & IoT"
        title="Visibility, control, convenience and security."
        description="SmartFocus turns buildings and facilities into connected, secure and efficient environments — at home and at work, managed from anywhere in the world."
      />
      <Section pad="major">
        <SiteContainer>
          <SectionHeader eyebrow="Capabilities" title="What SmartFocus delivers" description={smart.desc} />
          <StaggerContainer className="grid-12 mt-12">
            {smart.capabilities.map((c, i) => (
              <StaggerItem key={c.title} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full">
                  <h3 className="t-h5 text-navy">{c.title}</h3>
                  <p className="t-body-sm text-slate mt-2">{c.desc}</p>
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>
      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader eyebrow="Deployment" title="Subscription or on-premises" description="Corporate customers choose between a subscription model with no major capital outlay, or deploying the solution on-premises." />
              <p className="t-meta text-slate mt-6 max-w-2xl">{smart.note}</p>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks title="Related" links={[{ label: "SmartFocus", href: "/businesses/smartfocus" }, { label: "Automation pillar", href: "/solutions/automation" }, { label: "Enquire", href: "/contact" }]} />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
