import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero, CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { RevealOnScroll } from "@/components/ui/Motion";
import { LocationMap } from "@/components/site/LocationMap";
import { locations } from "@/data/locations";
import { company } from "@/data/content";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Locations",
  description:
    "Focus Group offices in Lagos, Abuja and Port Harcourt, with remote presence in Accra, Ghana — supporting clients nationwide across Nigeria.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Locations"
        title="Where we work."
        description="Three Nigerian offices and a remote presence in Ghana — a nationwide reach that supports clients across 36 states and the FCT."
        ctaLabel="Discuss an engagement"
        ctaHref="/contact"
      />

      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="Interactive map"
            title="Our offices"
            description="Map positions are approximate city locations. Use the office list below for exact addresses."
          />
          <div className="mt-8">
            <LocationMap locations={locations} />
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader
            eyebrow="Office directory"
            title="Visit or call us"
            description={`${company.phoneDisplay} · ${company.email} · Mon–Fri 09:00–18:00 WAT`}
          />
          <div className="grid-12 mt-10 gap-6">
            {locations.map((loc, i) => (
              <RevealOnScroll key={loc.city} className="col-span-4 md:col-span-4 lg:col-span-6">
                <StandardCard className="h-full flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <span className="t-eyebrow text-teal">{loc.role}</span>
                    {loc.remote && (
                      <span className="rounded-full border border-divider px-2 py-0.5 t-meta text-slate">
                        Remote presence
                      </span>
                    )}
                  </div>
                  <h2 className="t-h4 text-navy">{loc.city}</h2>
                  <p className="t-body-sm text-slate">
                    {loc.address.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </p>
                  <div className="mt-auto pt-2">
                    <a
                      href={`tel:${company.phoneHref.replace("tel:", "")}`}
                      className="inline-flex min-h-[40px] items-center t-body-sm font-semibold text-navy hover:text-teal"
                    >
                      {company.phoneDisplay}
                    </a>
                  </div>
                </StandardCard>
              </RevealOnScroll>
            ))}
          </div>
          <p className="t-meta text-slate mt-8 max-w-2xl">
            Accra is a remote presence, not a registered physical office. {company.footprint}
          </p>
        </SiteContainer>
      </Section>

      <Section pad="medium">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <SectionHeader
                eyebrow="Nationwide reach"
                title="Serving organisations across Nigeria"
                description="From our offices we coordinate delivery nationwide, with engineering and support teams able to reach clients across the country."
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <CrossLinks
                title="Related"
                links={[
                  { label: "Contact us", href: "/contact" },
                  { label: "The group", href: "/company" },
                  { label: "Selected projects", href: "/case-studies" },
                ]}
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
