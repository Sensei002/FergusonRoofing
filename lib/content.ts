import { asc, eq } from "drizzle-orm";
import { cmsEntries } from "@/db/schema";
import { getDatabase } from "@/lib/db";
import type { CmsEntry, EntryType } from "@/lib/types";

const photo = (id: string, width = 1500) =>
  "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + width + "&q=85";

export const defaultEntries: CmsEntry[] = [
  {
    id: null, type: "site_settings", slug: "business", title: "Ferguson Roofing",
    summary: "Family-owned roofing craftsmanship since 1969.", body: null, imageUrl: null,
    data: {
      phone: "(603) 399-4470",
      email: "TJ@FergusonRoof.com",
      address: "PO Box 81, Westmoreland, NH 03467",
      eyebrow: "FAMILY-OWNED ROOFING CRAFTSMANSHIP SINCE 1969",
      heroTitle: "Roofing built on craftsmanship. Trusted through generations.",
      heroDescription: "From residential roofing to complex commercial projects, Ferguson Roofing brings decades of experience and thoughtful workmanship to New Hampshire properties.",
      heroImageUrl: photo("photo-1600585154340-be6161a56a0c", 2400),
      introEyebrow: "A ROOFING TRADITION",
      introTitle: "More than a roof.|A commitment to doing it right.",
      introBody: "Ferguson Roofing began in 1969 with Ted Ferguson and a belief that good work should speak for itself. That family-owned heritage still shapes the way the company approaches every roof: with care, experience, and attention to the details that matter.",
      introImageUrl: photo("photo-1600607687939-ce8a6c25118c"),
      leadNotificationEmail: "TJ@FergusonRoof.com",
      craftsmanshipEyebrow: "THE FERGUSON APPROACH",
      craftsmanshipTitle: "Some things are|worth doing|the old-school way.",
      craftsmanshipBody: "Tools and products change. Careful workmanship never goes out of style. Ferguson Roofing’s published approach to asphalt shingles is to hand-nail each nail rather than use nail guns — a small detail that says a lot about the value placed on the finish.",
      craftsmanshipImageUrl: photo("photo-1621905251189-08b45d6a269e", 1800),
      ctaEyebrow: "LET’S TALK ABOUT YOUR ROOF",
      ctaTitle: "Start with a|conversation.",
      ctaBody: "Tell us a little about your project. We’ll help you take the next step.",
      ctaImageUrl: photo("photo-1600607687920-4e2a09cf159d", 2200),
      serviceArea: "Cheshire County and surrounding New Hampshire communities",
      since: "1969",
      additionalPhone: "(603) 209-5699"
    },
    published: true, sortOrder: 0
  },
  {
    id: null, type: "pages", slug: "about", title: "A family tradition of doing the job right",
    summary: "Ferguson Roofing was founded by Ted Ferguson in 1969 and remains rooted in family ownership and traditional workmanship.",
    body: "For generations, Ferguson Roofing has helped New Hampshire property owners protect the places that matter. The company’s story began in 1969 with Ted Ferguson and a simple belief: quality workmanship and honest communication should be at the heart of every roof.\n\nThat heritage continues through a practical, detail-minded approach to roofing. From selecting the right roofing system to the finishing details, the goal is a roof that looks right, performs as intended, and is installed with care.\n\nFerguson Roofing describes its asphalt-shingle approach as hand-nailing rather than relying on nail guns. It is a distinctive expression of the company’s traditional craftsmanship philosophy.",
    imageUrl: photo("photo-1600585154340-be6161a56a0c"),
    data: { eyebrow: "OUR STORY" }, published: true, sortOrder: 0
  },
  {
    id: null, type: "services", slug: "residential-roofing", title: "Residential Roofing",
    summary: "Thoughtful roofing solutions for the homes New Hampshire families call their own.",
    body: "From a new roof to an informed conversation about materials, Ferguson Roofing works with homeowners on roofing systems suited to the property. Ask about asphalt shingles, slate, standing-seam metal, and wood shake options.",
    imageUrl: photo("photo-1600607687939-ce8a6c25118c"),
    data: { icon: "home", cta: "Discuss your home", audience: "Homeowners" }, published: true, sortOrder: 1
  },
  {
    id: null, type: "services", slug: "commercial-roofing", title: "Commercial Roofing",
    summary: "Roofing experience for commercial, industrial, and municipal properties.",
    body: "Ferguson Roofing's published website describes commercial roofing experience across commercial, industrial, and municipal buildings. Contact the team to discuss your property and confirm the best path for your project.",
    imageUrl: photo("photo-1486406146926-c627a92ad1ab"),
    data: { icon: "building", cta: "Discuss a commercial project" }, published: true, sortOrder: 2
  },
  {
    id: null, type: "services", slug: "roof-repair", title: "Roof Repair",
    summary: "A careful assessment and a practical plan for roofing concerns.",
    body: "A roof leak or visible damage deserves a clear next step. Describe what you are seeing and arrange a conversation with Ferguson Roofing about the property, the roof system, and potential repair options.",
    imageUrl: photo("photo-1621905251189-08b45d6a269e"),
    data: { icon: "wrench", cta: "Request an assessment" }, published: true, sortOrder: 3
  },
  {
    id: null, type: "services", slug: "roof-restoration", title: "Roof Restoration",
    summary: "Explore whether restoration or replacement is the right direction for your roof.",
    body: "Every roof is different. The right solution depends on the existing system, condition, building, and project goals. Talk with Ferguson Roofing about the options available for your property.",
    imageUrl: photo("photo-1600566753086-00f18fb6b3ea"),
    data: { icon: "shield", cta: "Explore your options" }, published: true, sortOrder: 4
  },
  {
    id: null, type: "materials", slug: "standing-seam-metal", title: "Standing Seam Metal",
    summary: "Crisp architectural lines and a distinctive metal-roof profile.",
    body: "Standing-seam metal roofing creates a clean, structured roofline. Explore color, profile, panel details, and suitability for your building with the Ferguson Roofing team.",
    imageUrl: photo("photo-1600585154526-990dced4db0d"),
    data: { label: "Architectural metal", benefit: "A clean, contemporary roof profile" }, published: true, sortOrder: 1
  },
  {
    id: null, type: "materials", slug: "natural-slate", title: "Natural Slate",
    summary: "A timeless roofing material with unmistakable New England character.",
    body: "Natural slate brings depth, texture, and a classic architectural presence. The building structure and roof design matter when considering slate; request a conversation about whether it is appropriate for your property.",
    imageUrl: photo("photo-1600585154340-be6161a56a0c"),
    data: { label: "Natural stone", benefit: "Classic texture and character" }, published: true, sortOrder: 2
  },
  {
    id: null, type: "materials", slug: "asphalt-shingles", title: "Asphalt Shingles",
    summary: "A versatile roofing choice with a wide range of colors and profiles.",
    body: "Asphalt shingles remain a familiar option for many homes. Ferguson Roofing's existing website describes a hand-nailing approach to asphalt-shingle installation. Confirm the exact installation specification for your project during consultation.",
    imageUrl: photo("photo-1600607687920-4e2a09cf159d"),
    data: { label: "Versatile protection", benefit: "Many colors and profiles" }, published: true, sortOrder: 3
  },
  {
    id: null, type: "materials", slug: "architectural-shingles", title: "Laminated & Architectural Shingles",
    summary: "Dimensional shingle profiles for a more layered roof appearance.",
    body: "Laminated and architectural shingles offer a dimensional look with options that complement many home styles. Discuss available products and specifications with Ferguson Roofing.",
    imageUrl: photo("photo-1600566753190-17f0baa2a6c3"),
    data: { label: "Dimensional profile", benefit: "A layered architectural appearance" }, published: true, sortOrder: 4
  },
  {
    id: null, type: "materials", slug: "wood-shake", title: "Wood Shake",
    summary: "Natural texture and traditional character for select architectural styles.",
    body: "Wood shake roofing has a distinctive natural appearance. Suitability, maintenance expectations, and local requirements should be discussed for each property.",
    imageUrl: photo("photo-1600607687939-ce8a6c25118c"),
    data: { label: "Natural character", benefit: "Distinctive texture" }, published: true, sortOrder: 5
  },
  {
    id: null, type: "testimonials", slug: "jh-westmoreland", title: "JH — Westmoreland",
    summary: "Westmoreland, New Hampshire",
    body: "The crew was very considerate and did a fine job.",
    imageUrl: null, data: { attribution: "JH", location: "Westmoreland, NH", quoteNeedsReview: true },
    published: true, sortOrder: 1
  },
  {
    id: null, type: "testimonials", slug: "sharon-peterborough", title: "Sharon — Peterborough",
    summary: "Peterborough, New Hampshire",
    body: "Your conscientious daily clean-up ... set you above ordinary good workmen.",
    imageUrl: null, data: { attribution: "Sharon", location: "Peterborough, NH", quoteNeedsReview: true },
    published: true, sortOrder: 2
  },
  {
    id: null, type: "faqs", slug: "free-estimates", title: "Does Ferguson Roofing offer free estimates?",
    summary: null, body: "The existing website advertises free estimates. Contact the team to discuss your property and project.",
    imageUrl: null, data: {}, published: true, sortOrder: 1
  },
  {
    id: null, type: "faqs", slug: "roofing-materials", title: "Which roofing material is right for my property?",
    summary: null, body: "It depends on the building, roof structure, appearance, budget, and project requirements. Ferguson Roofing can discuss the material options it currently offers.",
    imageUrl: null, data: {}, published: true, sortOrder: 2
  },
  {
    id: null, type: "faqs", slug: "repair-or-replace", title: "Should I repair or replace my roof?",
    summary: null, body: "The right decision depends on the roof system and its condition. A project-specific assessment is the best starting point.",
    imageUrl: null, data: {}, published: true, sortOrder: 3
  },
  {
    id: null, type: "faqs", slug: "service-area", title: "What areas does Ferguson Roofing serve?",
    summary: null, body: "The existing website identifies Cheshire County and surrounding areas. Contact the company to confirm service availability for your address.",
    imageUrl: null, data: {}, published: true, sortOrder: 4
  }
];

function normalizeRow(row: typeof cmsEntries.$inferSelect): CmsEntry {
  return {
    id: row.id, type: row.type as EntryType, slug: row.slug, title: row.title,
    summary: row.summary, body: row.body, imageUrl: row.imageUrl,
    data: (row.data ?? {}) as Record<string, unknown>,
    published: row.published, sortOrder: row.sortOrder
  };
}

export async function getEntries(type: EntryType, includeDrafts = false): Promise<CmsEntry[]> {
  const defaults = defaultEntries.filter((entry) => entry.type === type);
  const database = getDatabase();
  if (!database) return includeDrafts ? defaults : defaults.filter((entry) => entry.published);

  try {
    const rows = await database.select().from(cmsEntries).where(eq(cmsEntries.type, type)).orderBy(asc(cmsEntries.sortOrder));
    const merged = new Map(defaults.map((entry) => [entry.slug, entry]));
    for (const row of rows) merged.set(row.slug, normalizeRow(row));
    return [...merged.values()].filter((entry) => includeDrafts || entry.published).sort((a, b) => a.sortOrder - b.sortOrder);
  } catch {
    return includeDrafts ? defaults : defaults.filter((entry) => entry.published);
  }
}

export async function getEntry(type: EntryType, slug: string): Promise<CmsEntry | null> {
  return (await getEntries(type, true)).find((item) => item.slug === slug) ?? null;
}

export async function getAllAdminEntries(): Promise<CmsEntry[]> {
  const defaults = defaultEntries.slice();
  const database = getDatabase();
  if (!database) return defaults;
  try {
    const rows = await database.select().from(cmsEntries).orderBy(asc(cmsEntries.type), asc(cmsEntries.sortOrder));
    const merged = new Map(defaults.map((entry) => [entry.type + ":" + entry.slug, entry]));
    for (const row of rows) {
      const item = normalizeRow(row);
      merged.set(item.type + ":" + item.slug, item);
    }
    return [...merged.values()];
  } catch {
    return defaults;
  }
}
