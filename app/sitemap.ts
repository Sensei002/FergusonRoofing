import type { MetadataRoute } from "next";
import { getEntries } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://fergusonroof.com";
  const [services, materials, pages] = await Promise.all([
    getEntries("services"), getEntries("materials"), getEntries("pages")
  ]);
  const routes = ["", "/about", "/contact", "/projects", "/testimonials", "/faq"].map((route) => ({
    url: base + route,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.7
  }));
  const dynamicRoutes = [
    ...services.map((item) => ({ url: base + "/services/" + item.slug, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.65 })),
    ...materials.map((item) => ({ url: base + "/materials/" + item.slug, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.55 })),
    ...pages.filter((item) => item.slug !== "about").map((item) => ({ url: base + "/pages/" + item.slug, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 }))
  ];
  return [...routes, ...dynamicRoutes];
}
