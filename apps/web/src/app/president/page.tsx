import type { Metadata } from "next";
import Image from "next/image";
import { Shell } from "@/components/site/Shell";
import { CrossLinks } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { Eyebrow, DisplayHeading } from "@/components/ui/Typography";
import { RevealOnScroll } from "@/components/ui/Motion";
import { QuoteBlock } from "@/components/site/CredibilityParts";
import { presidentMessage } from "@/data/credibility";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "President's message",
  description:
    "Dr. Oladipo Raji, President and CEO of Focus Group, on African ingenuity, bridging the digital divide and building homegrown technology expertise that competes globally.",
  path: "/president",
});

export default function PresidentPage() {
  return (
    <Shell>
      <section className="bg-deep text-white pt-[128px] pb-16 md:pt-[168px] md:pb-24">
        <SiteContainer>
          <RevealOnScroll className="grid-12 gap-y-12 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <Image
                src="/ceo.jpg"
                alt="Dr. Oladipo Raji, President and CEO of Focus Group"
                width={2048}
                height={2560}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full rounded-[14px] object-cover object-top aspect-[4/5] bg-white/5"
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6 flex flex-col gap-6">
              <Eyebrow tone="white">President&rsquo;s message</Eyebrow>
              <DisplayHeading level="display-2" className="text-white">
                &ldquo;African ingenuity can deliver world-class outcomes.&rdquo;
              </DisplayHeading>
              <p className="t-body-lg text-white/70">
                A word from Dr. Oladipo Raji, DBA — President and Chief Executive Officer.
              </p>
            </div>
          </RevealOnScroll>
        </SiteContainer>
      </section>

      <Section pad="major">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <RevealOnScroll className="flex flex-col gap-6 max-w-[68ch]">
                {presidentMessage.paragraphs.map((p, i) => (
                  <p key={i} className={i === 0 ? "t-body-lg text-navy" : "t-body text-slate"}>
                    {p}
                  </p>
                ))}
                <div className="pt-4 border-t border-divider">
                  <p className="t-body text-navy font-semibold">{presidentMessage.name}</p>
                  <p className="t-meta text-slate">{presidentMessage.role}</p>
                </div>
                <p className="t-meta text-slate/80">{presidentMessage.attributionNote}</p>
              </RevealOnScroll>
            </div>
            <aside className="col-span-4 md:col-span-8 lg:col-span-5">
              <div className="sticky top-32 flex flex-col gap-8">
                <CrossLinks
                  title="Continue"
                  links={[
                    { label: "Leadership team", href: "/leadership" },
                    { label: "The group", href: "/company" },
                    { label: "Selected projects", href: "/case-studies" },
                    { label: "Discuss an engagement", href: "/contact?intent=enterprise" },
                  ]}
                />
              </div>
            </aside>
          </div>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="dark">
        <SiteContainer>
          <div className="max-w-3xl">
            <QuoteBlock
              quote={presidentMessage.pullQuote}
              name={presidentMessage.name}
              role={presidentMessage.role}
            />
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
