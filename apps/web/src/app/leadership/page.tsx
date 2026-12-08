import type { Metadata } from "next";
import Image from "next/image";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { RevealOnScroll } from "@/components/ui/Motion";
import { Initials } from "@/components/site/CredibilityParts";
import { leaders } from "@/data/credibility";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Leadership",
  description:
    "The executive team leading Focus Group Limited — strategy, operations, finance, project delivery and technical services.",
  path: "/leadership",
});

export default function LeadershipPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Leadership"
        title="Accountability starts at the top."
        description="Focus Group is led by an executive team with direct, named responsibility for the group's strategy and delivery. Clients and partners know who is accountable."
        ctaLabel="Request corporate information"
        ctaHref="/contact?intent=credentials"
      />

      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="Executive team"
            title="The people who own the problem"
            description="Five executives lead the group. Each profile reflects the role and professional background documented in the company's corporate profile."
          />

          <div className="mt-14 flex flex-col">
            {leaders.map((leader, i) => (
              <RevealOnScroll key={leader.slug}>
                <article
                  id={leader.slug}
                  className={`grid-12 gap-y-6 py-12 ${i !== 0 ? "border-t border-divider" : ""}`}
                >
                  <div className="col-span-4 md:col-span-3 lg:col-span-3">
                    {leader.photo ? (
                      <Image
                        src={leader.photo}
                        alt={`Portrait of ${leader.name}`}
                        width={2048}
                        height={2560}
                        priority={i === 0}
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="w-full rounded-[14px] object-cover object-top aspect-[4/5] bg-light"
                      />
                    ) : (
                      <Initials name={leader.name} />
                    )}
                  </div>

                  <div className="col-span-4 md:col-span-5 lg:col-span-6 flex flex-col gap-4">
                    <div>
                      <h2 className="t-h3 text-navy">{leader.name}</h2>
                      <p className="t-meta text-teal mt-1">{leader.role}</p>
                    </div>
                    {leader.bio.map((p, j) => (
                      <p key={j} className="t-body text-slate">
                        {p}
                      </p>
                    ))}
                    <ul className="flex flex-wrap gap-2 pt-2" aria-label="Credentials">
                      {leader.credentials.map((c) => (
                        <li
                          key={c}
                          className="t-meta text-navy border border-divider bg-light rounded-full px-3 py-1"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="col-span-4 md:col-span-12 lg:col-span-3">
                    <div className="rounded-[14px] border border-divider bg-light p-6">
                      <p className="t-eyebrow text-slate">Areas of responsibility</p>
                      <p className="t-body-sm text-navy mt-2">{leader.focus}</p>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                eyebrow="Governance"
                title="How decisions are made"
                description="Strategy and capital decisions sit with the executive team. Delivery is quality-managed under ISO 9001:2015-aligned processes, with named owners for finance, operations and technical services."
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                title="Corporate"
                links={[
                  { label: "President's message", href: "/president" },
                  { label: "The group", href: "/company" },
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
