import type { Metadata } from "next";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageParts";
import { Section, SiteContainer } from "@/components/ui/Layout";
import { SectionHeader } from "@/components/ui/Typography";
import { StandardCard } from "@/components/ui/Cards";
import { RevealOnScroll, StaggerContainer, StaggerItem } from "@/components/ui/Motion";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Platform roadmap",
  description:
    "The proposed roadmap for the Focus Group platform — interactive location experience, AI assistant, and planned integrations.",
  path: "/roadmap",
  noindex: true,
});

type Task = {
  title: string;
  body: string;
  status: "Building now" | "Requires authentication" | "Deferred";
};

const buildingNow: Task[] = [
  {
    title: "Interactive location experience",
    body: "Map presentation of the Lagos, Abuja and Port Harcourt offices, with remote presence in Accra. Uses MapLibre GL JS (free, open-source Mapbox engine) with OpenStreetMap tiles — no key, no card, no usage cap. Includes expandable office markers and an accessible location list that works without the map.",
    status: "Building now",
  },
  {
    title: "AI website assistant",
    body: "One floating assistant that handles sales, project, support, careers, corporate and partnership enquiries. Identifies intent and routes the visitor to the right page or form. Text and voice. Answers only from approved company information and never invents products, prices, partnerships or outcomes.",
    status: "Building now",
  },
];

const authGated: Task[] = [
  {
    title: "Authentication (placeholder)",
    body: "Secure staff sign-in for the dashboard, with role-based permissions and multifactor authentication for privileged users. To be added — not implemented yet.",
    status: "Requires authentication",
  },
  {
    title: "Corporate CMS and staff dashboard",
    body: "Content editing, draft creation, review workflow, management approval, publishing controls, version history and activity logs for news, careers, partners and media. Publishing requires approval; unapproved content can never go live.",
    status: "Requires authentication",
  },
  {
    title: "Careers and recruitment portal",
    body: "Vacancies, individual job descriptions, per-vacancy eligibility screening with pass/fail notification, full application form, CV and document upload with malware scanning, and secure recruitment data handling.",
    status: "Requires authentication",
  },
];

const deferred: Task[] = [
  {
    title: "Enquiry and lead management",
    body: "Structured enquiries across six categories (general, project, partnership, support, newsletter, product) with validation, spam protection and a durable submission path so an integration failure never silently discards an enquiry. Held out of the near-term build.",
    status: "Deferred",
  },
  {
    title: "Email notifications",
    body: "Transactional email and notifications (Resend or company SMTP).",
    status: "Deferred",
  },
  {
    title: "Newsletter",
    body: "Consent-separated newsletter subscription — a general enquiry is not treated as newsletter consent.",
    status: "Deferred",
  },
  {
    title: "Booking / calendar",
    body: "Consultation scheduling for client and partner conversations.",
    status: "Deferred",
  },
];

const statusStyles: Record<Task["status"], string> = {
  "Building now": "text-teal border-teal/30 bg-teal/5",
  "Requires authentication": "text-navy border-divider bg-light",
  Deferred: "text-slate border-divider bg-white",
};

function TaskCard({ task }: { task: Task }) {
  return (
    <StandardCard className="h-full flex flex-col gap-3">
      <span
        className={`inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 t-meta ${statusStyles[task.status]}`}
      >
        {task.status}
      </span>
      <h3 className="t-h5 text-navy">{task.title}</h3>
      <p className="t-body-sm text-slate">{task.body}</p>
    </StandardCard>
  );
}

export default function RoadmapPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Platform roadmap"
        title="What is next for the Focus Group platform."
        description="The proposed scope for the platform's engagement and operations layer — what is being built now, what requires authentication, and what is held for a later stage."
      />

      <Section pad="major">
        <SiteContainer>
          <SectionHeader
            eyebrow="In progress"
            title="Building now"
            description="Two capabilities form the near-term build."
          />
          <StaggerContainer className="grid-12 mt-10">
            {buildingNow.map((t, i) => (
              <StaggerItem key={t.title} index={i} className="col-span-4 md:col-span-4 lg:col-span-6">
                <TaskCard task={t} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="light-grey">
        <SiteContainer>
          <SectionHeader
            eyebrow="Dependent on authentication"
            title="Requires a staff sign-in"
            description="These modules need secure authentication before they can be built. Authentication itself is a placeholder for now."
          />
          <StaggerContainer className="grid-12 mt-10">
            {authGated.map((t, i) => (
              <StaggerItem key={t.title} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <TaskCard task={t} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>

      <Section pad="medium">
        <SiteContainer>
          <SectionHeader
            eyebrow="Held for later"
            title="Deferred integrations"
            description="Documented as placeholders for future workstreams. Nothing here is implemented yet."
          />
          <StaggerContainer className="grid-12 mt-10">
            {deferred.map((t, i) => (
              <StaggerItem key={t.title} index={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                <TaskCard task={t} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </SiteContainer>
      </Section>

      <Section pad="medium" tone="dark">
        <SiteContainer>
          <div className="grid-12 gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <SectionHeader
                tone="dark"
                eyebrow="Delivery"
                title="Self-hosted on company servers"
                description="The platform runs on the company's own infrastructure rather than paid hosting: the website on Node, the database on self-hosted Postgres, with free map tiles. The AI assistant calls a hosted model API."
              />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <SectionHeader
                tone="dark"
                eyebrow="AI provider"
                title="Gemini Flash — recommended"
                description="Google Gemini 2.5 Flash offers the best quality-per-dollar for a guarded website assistant, with native audio for voice and a realistic cost of a few dollars per month."
              />
            </div>
          </div>
        </SiteContainer>
      </Section>
    </Shell>
  );
}
