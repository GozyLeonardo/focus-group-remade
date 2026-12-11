import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { RevealOnScroll } from "@/components/ui/Motion";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Frequently asked questions",
  description:
    "Quick answers about Focus Group's services, locations, support and quality management.",
  path: "/faq",
});

const faqs = [
  {
    q: "What services does Focus Group provide?",
    a: "Six specialist pillars under MISSAB+ — managed services, infrastructure, software, security, automation and bespoke solutions — with artificial intelligence as the '+', embedded across every service area rather than a separate silo. They are delivered through our five businesses: InfraFocus, SoftFocus, SmartFocus, ConnectFocus and SoftSolutions Concept.",
  },
  {
    q: "Where is Focus Group located?",
    a: "Our head office is in Lekki Phase 1, Lagos, with a northern office in Wuse 2, Abuja, and a southern office in Port Harcourt, Rivers State. We also operate from Accra and support clients nationwide across 36 states and the FCT.",
  },
  {
    q: "How do I contact support?",
    a: "Our managed services team handles day-to-day support, monitoring and incident response. Call +234 708 257 9935, email info@focusgroupng.com, or use the enquiry form on our client support page — we reply within one business day.",
  },
  {
    q: "Is Focus Group ISO certified?",
    a: "Yes. Focus Group operates a quality management system aligned to ISO 9001:2015, covering delivery, documentation and continuous improvement. The certificate and its current scope are available to verified requesters through our credentials page.",
  },
  {
    q: "How quickly will I hear back?",
    a: "We reply to enquiries within one business day. Support requests are acknowledged the same day and routed to the managed services team for response.",
  },
];

export default function FaqPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="FAQs"
        title="Frequently asked questions"
        description="Quick answers about our products, services and support. If your question is not here, ask us directly."
      />

      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <RevealOnScroll>
                <FaqAccordion items={faqs} />
              </RevealOnScroll>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <SectionHeader
                eyebrow="Still have a question?"
                title="Ask us directly"
                description="Send it to our team and we will answer directly. Our specialists cover every service area."
              />
              <div className="mt-8 flex flex-col gap-3">
                <PrimaryButton href="/client-support">Talk to a specialist</PrimaryButton>
                <SecondaryButton href="/contact">Contact us</SecondaryButton>
              </div>
            </div>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <CrossLinks
            title="Related"
            links={[
              { label: "Client support", href: "/client-support" },
              { label: "Quality & ISO 9001:2015", href: "/quality" },
              { label: "Locations", href: "/locations" },
              { label: "Our services", href: "/solutions" },
            ]}
          />
        </SiteContainer>
      </Section>
    </Shell>
  );
}
