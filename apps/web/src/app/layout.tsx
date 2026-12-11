import type { Metadata } from "next";
import { Instrument_Sans, IBM_Plex_Sans, Inter_Tight } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/seo";
import { Assistant } from "@/components/site/Assistant";
import { Preloader } from "@/components/ui/Preloader";
import { businesses, company } from "@/data/content";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Focus Group Limited — Engineering Africa's digital future",
    template: "%s · Focus Group Limited",
  },
  description:
    "Focus Group Limited is a Nigerian ICT group delivering managed services, infrastructure, software, security, automation and AI to enterprise and public-sector organisations across Africa.",
  applicationName: "Focus Group Limited",
  keywords: [
    "Focus Group Limited",
    "Nigerian ICT company",
    "enterprise technology Nigeria",
    "ICT infrastructure Africa",
    "managed services Nigeria",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "Focus Group Limited",
    title: "Focus Group Limited — Engineering Africa's digital future",
    description:
      "An integrated Nigerian ICT group: infrastructure, connectivity, software, automation and smart systems, delivered by five specialist businesses as one accountable partner.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Focus Group Limited",
    description:
      "An integrated Nigerian ICT group delivering enterprise technology across Africa.",
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Focus Group Limited",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "Nigerian ICT group delivering managed services, infrastructure, software, security, automation and AI through five specialist businesses.",
  foundingDate: "2016",
  telephone: company.phoneDisplay,
  email: company.email,
  address: company.offices.map((o) => ({
    "@type": "PostalAddress",
    addressLocality: o.city,
    streetAddress: o.lines.join(", "),
    addressCountry: "NG",
  })),
  subOrganization: businesses.map((b) => ({
    "@type": "Organization",
    name: b.name,
    description: b.tagline,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      className={`${instrument.variable} ${ibmPlex.variable} ${interTight.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
        <Assistant />
        <Preloader />
      </body>
    </html>
  );
}
