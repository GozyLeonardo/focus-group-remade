import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/site/Shell";
import { SiteContainer } from "@/components/ui/Layout";
import { Eyebrow, DisplayHeading } from "@/components/ui/Typography";
import { PrimaryButton } from "@/components/ui/Buttons";
import { RevealOnScroll } from "@/components/ui/Motion";
import { Marquee } from "@/components/site/Marquee";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Focus Group Limited — Engineering Africa's digital future",
    description:
      "Focus Group Limited is a Nigerian ICT group delivering managed services, infrastructure, software, security, automation and AI through five specialist businesses.",
    path: "/",
  }),
  // Absolute title so the root template is not appended to the home page.
  title: { absolute: "Focus Group Limited — Engineering Africa's digital future" },
};

export default function Home() {
  return (
    <Shell>
      <section className="bg-deep text-white min-h-[92vh] flex items-center pt-[120px] pb-20">
        <SiteContainer>
          <RevealOnScroll className="max-w-4xl flex flex-col gap-7">
            <Eyebrow tone="white">Focus Group Limited · Est. 2016</Eyebrow>
            <DisplayHeading level="display-1" className="text-white">
              We own the problem.
            </DisplayHeading>
            <p className="t-body-lg text-white/70 max-w-2xl">
              An integrated Nigerian ICT group. Infrastructure, connectivity, software,
              automation and smart systems — delivered by five specialist businesses as one
              accountable partner for enterprise and public-sector organisations.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <PrimaryButton href="/company" className="btn-light">The group</PrimaryButton>
              <Link href="/case-studies" className="text-link text-link--on-dark">
                <span>Delivery experience</span>
              </Link>
            </div>
          </RevealOnScroll>
        </SiteContainer>
      </section>

      <Marquee />

      <section className="bg-white py-16">
        <SiteContainer>
          <div className="grid-12 gap-y-8">
            {[
              { t: "Capabilities", d: "Managed services, infrastructure, software, security, automation and bespoke solutions.", h: "/solutions" },
              { t: "Leadership", d: "The executive team accountable for strategy, operations and delivery.", h: "/leadership" },
              { t: "Credentials", d: "Quality management, recognition and corporate information for due diligence.", h: "/credentials" },
            ].map((x) => (
              <Link key={x.h} href={x.h} className="col-span-4 md:col-span-4 lg:col-span-4 group rounded-[14px] border border-divider bg-light p-8 hover:border-teal/50 transition-colors">
                <h2 className="t-h5 text-navy group-hover:text-teal transition-colors">{x.t}</h2>
                <p className="t-body-sm text-slate mt-2">{x.d}</p>
              </Link>
            ))}
          </div>
        </SiteContainer>
      </section>
    </Shell>
  );
}
