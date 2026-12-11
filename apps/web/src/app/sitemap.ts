import type { MetadataRoute } from "next";
import { businesses, industries, pillars, products } from "@/data/content";
import { caseStudies } from "@/data/credibility";
import { vacancySlugs } from "@/data/careers";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-08T00:00:00.000Z");

  const staticRoutes: { path: string; priority: number; freq: "daily" | "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, freq: "weekly" },
    { path: "/company", priority: 0.9, freq: "monthly" },
    { path: "/solutions", priority: 0.9, freq: "monthly" },
    { path: "/businesses", priority: 0.9, freq: "monthly" },
    { path: "/products", priority: 0.8, freq: "monthly" },
    { path: "/industries", priority: 0.8, freq: "monthly" },
    { path: "/case-studies", priority: 0.9, freq: "monthly" },
    { path: "/clients", priority: 0.7, freq: "monthly" },
    { path: "/partners", priority: 0.7, freq: "monthly" },
    { path: "/quality", priority: 0.7, freq: "monthly" },
    { path: "/awards", priority: 0.6, freq: "monthly" },
    { path: "/credentials", priority: 0.7, freq: "monthly" },
    { path: "/leadership", priority: 0.8, freq: "monthly" },
    { path: "/president", priority: 0.7, freq: "monthly" },
    { path: "/how-we-deliver", priority: 0.8, freq: "monthly" },
    { path: "/scotia", priority: 0.6, freq: "monthly" },
    { path: "/cloud", priority: 0.6, freq: "monthly" },
    { path: "/smart-systems", priority: 0.6, freq: "monthly" },
    { path: "/bespoke", priority: 0.6, freq: "monthly" },
    { path: "/locations", priority: 0.6, freq: "monthly" },
    { path: "/careers", priority: 0.6, freq: "monthly" },
    { path: "/faq", priority: 0.6, freq: "monthly" },
    { path: "/client-support", priority: 0.6, freq: "monthly" },
    { path: "/contact", priority: 0.8, freq: "yearly" },
    { path: "/privacy", priority: 0.3, freq: "yearly" },
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${SITE_URL}${r.path}`,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
    })),
    ...pillars.map((p) => ({ url: `${SITE_URL}/solutions/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...businesses.map((b) => ({ url: `${SITE_URL}/businesses/${b.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...products.map((p) => ({ url: `${SITE_URL}/products/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...industries.map((i) => ({ url: `${SITE_URL}/industries/${i.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...caseStudies.map((c) => ({ url: `${SITE_URL}/case-studies/${c.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...vacancySlugs.map((slug) => ({ url: `${SITE_URL}/careers/${slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
