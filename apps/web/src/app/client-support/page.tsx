import type { Metadata } from "next";
import { Phone, Mail, ShieldCheck } from "lucide-react";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { ContactForm } from "@/components/site/ContactForm";
import { company } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Client support",
  description:
    "Our managed services team handles day-to-day support, monitoring and incident response across Lagos, FCT and Rivers State.",
  path: "/client-support",
});

const routes = [
  {
    icon: Phone,
    title: "Call support",
    body: company.phoneDisplay,
    href: company.phoneHref,
    action: "Call now",
  },
  {
    icon: Mail,
    title: "Email support",
    body: company.email,
    href: `mailto:${company.email}`,
    action: "Send an email",
  },
  {
    icon: ShieldCheck,
    title: "Service coverage",
    body: "Monitoring and managed support across Lagos, FCT and Rivers State, delivered under our ISO 9001:2015 quality system.",
  },
];

export default function ClientSupportPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Client support"
        title="We're here to help."
        description="Our managed services team handles day-to-day support, monitoring and incident response. Use the fastest route below, or describe the issue and we will come back to you within one business day."
      />

      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="Fastest routes to help"
            title="Reach the team directly"
            description="Choose the channel that fits the urgency of your request."
          />
          <StaggerContainer className="grid-12 mt-12">
            {routes.map((r, i) => (
              <StaggerItem key={r.title} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard className="h-full flex flex-col gap-3">
                  <r.icon size={26} strokeWidth={1.7} className="text-teal" aria-hidden="true" />
                  <h3 className="t-h5 text-navy">{r.title}</h3>
                  <p className="t-body-sm text-slate">{r.body}</p>
                  {r.href && r.action && (
                    <a
                      href={r.href}
                      className="mt-auto inline-flex min-h-[40px] items-center t-body-sm font-semibold text-navy underline underline-offset-4 hover:text-teal"
                    >
                      {r.action}
                    </a>
                  )}
                </StandardCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>

      <Section pad="major" tone="light-grey">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <SectionHeader
                eyebrow="Describe the issue"
                title="Send us an enquiry"
                description="Tell us what you need help with and the team will respond within one business day."
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <StandardCard className="p-6">
                <ContactForm initialCategory="Support" />
              </StandardCard>
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium">
        <SiteContainer>
          <CrossLinks
            title="Related"
            links={[
              { label: "FAQs", href: "/faq" },
              { label: "Contact", href: "/contact" },
              { label: "Locations", href: "/locations" },
              { label: "Managed services", href: "/solutions/managed-services" },
            ]}
          />
        </SiteContainer>
      </Section>
    </Shell>
  );
}
