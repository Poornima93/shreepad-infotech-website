import type { MetadataRoute } from "next";
import { services } from "@/lib/services";

const siteUrl = "https://shreepad-infotech-website.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/services`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/industries`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/solutions`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/insights`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/careers`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...coreRoutes, ...serviceRoutes];
}
