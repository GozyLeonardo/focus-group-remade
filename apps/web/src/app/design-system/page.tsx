import {
  Server,
  Shield,
  Cpu,
  Radio,
  Boxes,
  Database,
  Wifi,
  Zap,
} from "lucide-react";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteContainer, Section, Divider, IconWrapper } from "@/components/ui/Layout";
import { Eyebrow, DisplayHeading, SectionHeader } from "@/components/ui/Typography";
import {
  PrimaryButton,
  SecondaryButton,
  LightButton,
  TextLink,
} from "@/components/ui/Buttons";
import { StandardCard, DarkFeatureCard, CapabilityCard } from "@/components/ui/Cards";
import { StatBlock } from "@/components/ui/StatBlock";
import {
  RevealOnScroll,
  StaggerContainer,
  StaggerItem,
  ImageReveal,
} from "@/components/ui/Motion";

const COLOURS = [
  { name: "Navy", hex: "#0B2A5B", cls: "bg-navy" },
  { name: "Green", hex: "#5BB531", cls: "bg-brand-green" },
  { name: "Pale blue", hex: "#9CC9E6", cls: "bg-pale" },
  { name: "Slate", hex: "#5A6B8C", cls: "bg-slate" },
  { name: "Deep navy", hex: "#0B1830", cls: "bg-deep" },
  { name: "Light grey", hex: "#F4F6FA", cls: "bg-light border border-divider" },
  { name: "Divider grey", hex: "#E3E7F0", cls: "bg-divider" },
  { name: "White", hex: "#FFFFFF", cls: "bg-white border border-divider" },
];

const SPACING = [4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120, 144];

export default function DesignSystemPage() {
  return (
    <>
      <SiteHeader />
      <main className="pt-[88px]">
        {/* Page intro */}
        <Section pad="compact" className="border-b border-divider">
          <SiteContainer>
            <Eyebrow>Internal · not in public navigation</Eyebrow>
            <DisplayHeading level="display-2" className="text-navy mt-2">
              Design system
            </DisplayHeading>
            <p className="t-body-lg text-slate mt-4 max-w-2xl">
              The implemented Focus Group visual language — colours, typography,
              components and motion — that every subsequent phase inherits.
            </p>
          </SiteContainer>
        </Section>

        {/* A. Colours */}
        <Section pad="medium" tone="light-grey">
          <SiteContainer>
            <SectionHeader eyebrow="A · Brand colours" title="Colour system" />
            <div className="grid-12 mt-10">
              {COLOURS.map((c) => (
                <div key={c.name} className="col-span-2 md:col-span-2 lg:col-span-3">
                  <div className={`h-20 rounded-[10px] ${c.cls}`} />
                  <p className="t-h5 text-navy mt-3">{c.name}</p>
                  <p className="t-meta text-slate uppercase">{c.hex}</p>
                </div>
              ))}
            </div>
          </SiteContainer>
        </Section>

        {/* B. Typography */}
        <Section pad="medium">
          <SiteContainer>
            <SectionHeader eyebrow="B · Typography" title="Type scale" />
            <div className="grid-12 mt-10 items-end gap-y-8">
              <TypeRow className="col-span-4 md:col-span-8 lg:col-span-12" label="Display 1 / Manrope 800 / 88px" cls="t-display-1">Simplify IT.</TypeRow>
              <TypeRow className="col-span-4 md:col-span-8 lg:col-span-12" label="Display 2 / Manrope 800 / 72px" cls="t-display-2">Integrated problem-solving.</TypeRow>
              <TypeRow className="col-span-4 md:col-span-8 lg:col-span-8" label="Heading 1 / 700 / 56px" cls="t-h1">A globally credible technology group</TypeRow>
              <TypeRow className="col-span-4 md:col-span-8 lg:col-span-8" label="Heading 2 / 700 / 44px" cls="t-h2">Five specialist businesses, one body</TypeRow>
              <TypeRow className="col-span-4 md:col-span-6 lg:col-span-6" label="Heading 3 / 700 / 32px" cls="t-h3">Enterprise infrastructure, delivered</TypeRow>
              <TypeRow className="col-span-4 md:col-span-4 lg:col-span-4" label="Heading 4 / 700 / 24px" cls="t-h4">Connectivity across Nigeria</TypeRow>
              <TypeRow className="col-span-4 md:col-span-3 lg:col-span-3" label="Heading 5 / 600 / 20px" cls="t-h5">Smart buildings &amp; IoT</TypeRow>
              <TypeRow className="col-span-4 md:col-span-8 lg:col-span-8" label="Body large / 400 / 19px" cls="t-body-lg">
                Focus Group designs, delivers and supports the technology that runs modern organisations.
              </TypeRow>
              <TypeRow className="col-span-4 md:col-span-8 lg:col-span-8" label="Body / 400 / 16px" cls="t-body">
                We bring infrastructure, connectivity, software, automation and smart systems together to solve complex organisational problems.
              </TypeRow>
              <TypeRow className="col-span-4 md:col-span-4 lg:col-span-4" label="Body small / 400 / 14px" cls="t-body-sm">
                Secondary supporting copy for cards, captions and detail.
              </TypeRow>
              <TypeRow className="col-span-4 md:col-span-4 lg:col-span-4" label="Eyebrow / IBM Plex Sans 700 / 11px" cls="t-eyebrow text-teal">
                Section identifier
              </TypeRow>
              <TypeRow className="col-span-4 md:col-span-4 lg:col-span-4" label="Metadata / IBM Plex Sans 500 / 12px" cls="t-meta text-slate">
                metadata · labels · captions
              </TypeRow>
            </div>
          </SiteContainer>
        </Section>

        {/* C. Buttons */}
        <Section pad="medium" tone="light-grey">
          <SiteContainer>
            <SectionHeader eyebrow="C · Buttons" title="Button system" />
            <div className="flex flex-wrap items-center gap-6 mt-10">
              <PrimaryButton>Primary button</PrimaryButton>
              <SecondaryButton>Secondary button</SecondaryButton>
              <PrimaryButton disabled>Disabled</PrimaryButton>
            </div>
            <div className="flex flex-wrap items-center gap-6 mt-6">
              <TextLink href="#">Text link</TextLink>
            </div>
            <div className="mt-8 rounded-[14px] bg-deep p-10 flex flex-wrap items-center gap-6">
              <LightButton>Light button</LightButton>
              <TextLink href="#" onDark>
                Text link on dark
              </TextLink>
            </div>
          </SiteContainer>
        </Section>

        {/* E. Cards */}
        <Section pad="medium">
          <SiteContainer>
            <SectionHeader eyebrow="E · Cards" title="Card system" />
            <StaggerContainer className="grid-12 mt-10">
              <StaggerItem index={0} className="col-span-4 md:col-span-4 lg:col-span-4">
                <StandardCard>
                  <p className="t-eyebrow text-teal">Standard card</p>
                  <h3 className="t-h5 text-navy mt-2">Infrastructure</h3>
                  <p className="t-body-sm text-slate mt-2">
                    Servers, storage and networks delivered and supported across the nation.
                  </p>
                </StandardCard>
              </StaggerItem>
              <StaggerItem index={1} className="col-span-4 md:col-span-4 lg:col-span-4">
                <DarkFeatureCard>
                  <p className="t-eyebrow text-teal">Dark feature card</p>
                  <h3 className="t-h5 mt-2">Integrated delivery</h3>
                  <p className="t-body-sm text-white/70 mt-2">
                    Multiple specialist businesses, coordinated as one accountable partner.
                  </p>
                </DarkFeatureCard>
              </StaggerItem>
              <StaggerItem index={2} className="col-span-4 md:col-span-8 lg:col-span-4">
                <CapabilityCard
                  category="Smart buildings & IoT"
                  title="Smart utility metering"
                  description="Metering for every utility, with a vending platform that loads tokens remotely."
                  href="#"
                  icon={<Server size={28} strokeWidth={1.7} />}
                />
              </StaggerItem>
            </StaggerContainer>
          </SiteContainer>
        </Section>

        {/* F. Spacing */}
        <Section pad="medium" tone="light-grey">
          <SiteContainer>
            <SectionHeader eyebrow="F · Spacing" title="Spacing scale (8px base)" />
            <div className="flex flex-col gap-3 mt-10">
              {SPACING.map((s) => (
                <div key={s} className="flex items-center gap-4">
                  <span className="t-meta text-slate w-10 text-right">{s}px</span>
                  <div className="h-4 bg-teal rounded-[2px]" style={{ width: `${s * 2}px` }} />
                </div>
              ))}
            </div>
          </SiteContainer>
        </Section>

        {/* G. Radius & surfaces */}
        <Section pad="medium">
          <SiteContainer>
            <SectionHeader eyebrow="G · Borders & surfaces" title="Radius and elevation" />
            <div className="flex flex-wrap items-end gap-8 mt-10">
              <RadiusSample label="Control · 6px" cls="rounded-[6px]" />
              <RadiusSample label="Card · 10px" cls="rounded-[10px]" />
              <RadiusSample label="Panel · 14px" cls="rounded-[14px]" />
            </div>
          </SiteContainer>
        </Section>

        {/* H. Icons */}
        <Section pad="medium" tone="light-grey">
          <SiteContainer>
            <SectionHeader eyebrow="H · Icons" title="Lucide · 1.7px stroke" />
            <div className="flex flex-wrap items-center gap-8 mt-10 text-navy">
              <IconRow label="16px" icon={<Zap size={16} strokeWidth={1.7} />} />
              <IconRow label="20px" icon={<Wifi size={20} strokeWidth={1.7} />} />
              <IconRow label="28px" icon={<Server size={28} strokeWidth={1.7} />} />
              <IconWrapper size="lg">
                <Shield size={28} strokeWidth={1.7} />
              </IconWrapper>
              <IconWrapper size="md">
                <Cpu size={20} strokeWidth={1.7} />
              </IconWrapper>
              <IconWrapper size="sm">
                <Database size={16} strokeWidth={1.7} />
              </IconWrapper>
              <span className="text-slate"><Radio size={20} strokeWidth={1.7} /></span>
              <span className="text-teal"><Boxes size={20} strokeWidth={1.7} /></span>
            </div>
          </SiteContainer>
        </Section>

        {/* I. Motion */}
        <Section pad="medium">
          <SiteContainer>
            <SectionHeader eyebrow="I · Motion" title="Animation preview" description="Scroll to reveal. Run once. Respects prefers-reduced-motion." />
            <RevealOnScroll className="mt-10 rounded-[14px] bg-light p-10">
              <p className="t-eyebrow text-teal">Section reveal · 650ms</p>
              <p className="t-h4 text-navy mt-2">
                This block fades up 24px when 18% of it enters the viewport.
              </p>
            </RevealOnScroll>
            <StaggerContainer className="grid-12 mt-6">
              {[0, 1, 2, 3].map((i) => (
                <StaggerItem key={i} index={i} className="col-span-2 md:col-span-2 lg:col-span-3">
                  <div className="card">
                    <p className="t-body-sm text-slate">Staggered card {i + 1}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <ImageReveal className="mt-6 overflow-hidden rounded-[14px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ceo.jpg"
                alt="Portrait placeholder for image reveal"
                className="w-full h-64 object-cover"
              />
            </ImageReveal>
          </SiteContainer>
        </Section>

        {/* Credibility stats (counter demo) */}
        <Section pad="medium" tone="dark">
          <SiteContainer>
            <SectionHeader eyebrow="Approved statistics" title="Credibility" tone="dark" />
            <div className="grid-12 mt-10">
              <div className="col-span-4 md:col-span-8 lg:col-span-4">
                <StatBlock value={36} suffix="+" label="States served" tone="dark" />
              </div>
              <div className="col-span-4 md:col-span-8 lg:col-span-4">
                <StatBlock value={50} suffix="+" label="Engineers" tone="dark" />
              </div>
              <div className="col-span-4 md:col-span-8 lg:col-span-4">
                <StatBlock value={5} label="Specialist businesses" tone="dark" />
              </div>
            </div>
          </SiteContainer>
        </Section>

        <Divider />
      </main>
      <SiteFooter />
    </>
  );
}

function TypeRow({
  label,
  cls,
  children,
  className = "",
}: {
  label: string;
  cls: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className={`${cls} text-navy`}>{children}</p>
      <p className="t-meta text-slate mt-1">{label}</p>
    </div>
  );
}

function RadiusSample({ label, cls }: { label: string; cls: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`${cls} h-24 w-24 border border-divider bg-light`} />
      <p className="t-meta text-slate">{label}</p>
    </div>
  );
}

function IconRow({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {icon}
      <span className="t-meta text-slate">{label}</span>
    </div>
  );
}
