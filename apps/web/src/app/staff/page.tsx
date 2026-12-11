import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { LayoutDashboard, Inbox, LifeBuoy, Settings } from "lucide-react";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Staff dashboard",
  description: "Internal dashboard for the Focus Group team.",
  path: "/staff",
  noindex: true,
});

const panels = [
  { icon: Inbox, title: "Enquiries", note: "Enquiries received through the website, ready for triage." },
  { icon: LifeBuoy, title: "Support tickets", note: "Open client support requests and their status." },
  { icon: LayoutDashboard, title: "Service status", note: "Monitoring and incident view across managed services." },
  { icon: Settings, title: "Settings", note: "Team access, routing and notification preferences." },
];

export default function StaffDashboardPage() {
  return (
    <Shell>
      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="Internal"
            title="Staff dashboard"
            description="A single place for the team to see enquiries, support tickets and service status."
          />

          <div className="grid-12 mt-12">
            {panels.map((p) => (
              <div key={p.title} className="col-span-4 md:col-span-4 lg:col-span-3">
                <StandardCard className="h-full flex flex-col gap-3">
                  <p.icon size={26} strokeWidth={1.7} className="text-teal" aria-hidden="true" />
                  <h3 className="t-h5 text-navy">{p.title}</h3>
                  <p className="t-body-sm text-slate">{p.note}</p>
                  <p className="t-meta text-slate mt-auto">
                    Not yet connected to live data.
                  </p>
                </StandardCard>
              </div>
            ))}
          </div>

          <p className="t-body-sm text-slate mt-8 max-w-2xl">
            This dashboard is being prepared for the Focus Group team. Sign-in and live data
            depend on internal infrastructure that is still being provisioned — once it is ready,
            each panel will show real enquiries, tickets and service status.
          </p>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
