import type { MetadataRoute } from "next";
import { getEntries } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://fergusonroof.com";
  const [services, materials] = await Promise.all([getEntries("services"), getEntries("materials")]);
  const staticRoutes = ["", "/about", "/contact"].map((route) => ({
    url: base + route,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7
  }));
  const dynamicRoutes = [
    ...services.map((item) => ({ url: base + "/services/" + item.slug, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.65 })),
    ...materials.map((item) => ({ url: base + "/materials/" + item.slug, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.55 }))
  ];
  return [...staticRoutes, ...dynamicRoutes];
}
