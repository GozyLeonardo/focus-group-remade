import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { company } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy notice",
  description: "How Focus Group Limited handles the personal information of applicants and website visitors.",
  path: "/privacy",
});

const blocks = [
  {
    h: "Who we are",
    p: "Focus Group Limited is a Nigerian ICT group. This notice explains how we handle personal information collected through this website, including job applications.",
  },
  {
    h: "What we collect",
    p: "When you apply for a role we collect the details you give us: your name, contact information, location, eligibility answers and the CV or documents you attach. When you send an enquiry we collect the details you include in the form.",
  },
  {
    h: "How we use it",
    p: "We use your information only to assess your application, to contact you about the role you applied for, and to keep an internal record of applications. We do not sell your information and we do not share it with third parties except where a processor is necessary to operate our systems.",
  },
  {
    h: "Storage and security",
    p: "Application data is stored on protected infrastructure with access limited to authorised recruitment staff. Documents are validated for type and size on upload, and administrative actions are recorded. Your IP address is stored only as a one-way hash, never in raw form.",
  },
  {
    h: "Retention and deletion",
    p: "We keep application records for as long as is reasonably necessary for recruitment, after which they are deleted. You may request deletion of your data at any time by writing to us.",
  },
  {
    h: "Your rights",
    p: "Under the Nigeria Data Protection Act 2023 and applicable law, you may request access to, correction of, or deletion of your personal information, and you may withdraw consent. Contact us using the details below.",
  },
];

export default function PrivacyPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Privacy"
        title="Privacy notice"
        description="How we handle personal information, including job applications."
      />
      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <div className="space-y-8">
                {blocks.map((b) => (
                  <div key={b.h}>
                    <h2 className="t-h5 text-navy">{b.h}</h2>
                    <p className="t-body text-slate mt-2">{b.p}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <div className="rounded-[14px] border border-divider bg-light p-6">
                <h2 className="t-h5 text-navy">Contact</h2>
                <p className="t-body-sm text-slate mt-2">
                  For any privacy or data request, contact our data protection contact:
                </p>
                <p className="t-body-sm text-navy mt-3">{company.email}</p>
              </div>
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
