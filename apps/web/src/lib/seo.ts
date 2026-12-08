import type { Metadata } from "next";

const SITE = "Focus Group Limited";
const BASE_URL = "https://www.focusgroupng.net";

/** Build consistent, unique metadata for a page. */
export function pageMeta({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const url = `${BASE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · ${SITE}`,
      description,
      url,
      siteName: SITE,
      type: "website",
      locale: "en_GB",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${SITE}`,
      description,
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

export const SITE_URL = BASE_URL;
