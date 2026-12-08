import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { partnerClaim, partners, supportedPlatforms } from "@/data/credibility";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Partner ecosystem",
  description:
    "Focus Group's technology relationships across infrastructure, networking, software, security and Nigerian telecommunications — and its role as a local partner for global OEMs.",
  path: "/partners",
});

const GROUP_ORDER = [
  "Certified technology partner",
  "Telecommunications partner",
  "Supported platform",
  "Technology vendor",
  "Strategic partner",
] as const;

export default function PartnersPage() {
  const byCategory = GROUP_ORDER.map((cat) => ({
    category: cat,
    items: partners.filter((p) => p.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <Shell>
      <PageHero
        eyebrow="Partner ecosystem"
        title="Local capability for global technology."
        description="Focus Group works alongside leading technology vendors and Nigerian telecommunications operators. For OEMs, we offer an established route to enterprise and public-sector customers — with delivery and support in-country."
        ctaLabel="Discuss a technology partnership"
        ctaHref="/contact?intent=partnership"
      />

      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10 items-end">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                eyebrow="Technology relationships"
                title="Who we work with"
                description="Relationships are grouped by their nature. Certification status is stated only where the group can evidence it; supported platforms are not presented as certified partnerships."
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <StandardCard className="flex flex-col gap-1">
                <span className="t-display-2 text-teal leading-none">{partnerClaim.count}</span>
                <span className="t-body-sm text-navy mt-2">{partnerClaim.label}</span>
                <span className="t-meta text-slate mt-1">{partnerClaim.note}</span>
              </StandardCard>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-12">
            {byCategory.map((group) => (
              <RevealOnScroll key={group.category}>
                <div className="grid-12 gap-y-4">
                  <div className="col-span-4 md:col-span-3 lg:col-span-3">
                    <h2 className="t-h5 text-navy">{group.category}</h2>
                  </div>
                  <ul className="col-span-4 md:col-span-9 lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {group.items.map((p) => (
                      <li
                        key={p.name}
                        className="rounded-[10px] border border-divider bg-light px-4 py-3"
                      >
                        <span className="t-body-sm text-navy">{p.name}</span>
                        {p.note && <span className="block t-meta text-slate mt-1">{p.note}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            ))}

            <RevealOnScroll>
              <div className="grid-12 gap-y-4">
                <div className="col-span-4 md:col-span-3 lg:col-span-3">
                  <h2 className="t-h5 text-navy">Supported platforms</h2>
                </div>
                <div className="col-span-4 md:col-span-9 lg:col-span-9">
                  <ul className="flex flex-wrap gap-3">
                    {supportedPlatforms.map((p) => (
                      <li key={p} className="rounded-[10px] border border-divider bg-light px-4 py-3 t-body-sm text-navy">
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="t-meta text-slate mt-3 max-w-xl">
                    AWS and Azure are platforms we architect and deploy on. They are listed as
                    supported platforms, not as certified partnerships.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="dark">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                tone="dark"
                eyebrow="Why partner with us"
                title="A route into Africa's enterprise market"
                description="We bring customer relationships, delivery engineering, support and local presence. Partners bring technology. Together that is a complete proposition for enterprise and public-sector buyers."
              />
              <ul className="mt-8 grid sm:grid-cols-2 gap-4">
                {[
                  "Enterprise and public-sector customer access",
                  "In-country delivery and support engineering",
                  "Multi-vendor integration, not single-brand resale",
                  "Nationwide reach through operator relationships",
                ].map((x) => (
                  <li key={x} className="t-body-sm text-white/70 flex gap-3">
                    <span className="text-teal" aria-hidden="true">—</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                tone="dark"
                title="Related"
                links={[
                  { label: "The group", href: "/company" },
                  { label: "Businesses", href: "/businesses" },
                  { label: "Selected projects", href: "/case-studies" },
                  { label: "Discuss a technology partnership", href: "/contact?intent=partnership" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
