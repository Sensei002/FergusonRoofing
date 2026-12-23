"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { cmsEntries, leads } from "@/db/schema";
import { getDatabase } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/auth";

const entrySchema = z.object({
  type: z.enum(["pages", "services", "materials", "testimonials", "faqs", "projects", "site_settings"]),
  slug: z.string().trim().min(1).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(1).max(240),
  summary: z.string().max(5000).nullable(),
  body: z.string().max(30000).nullable(),
  imageUrl: z.string().url().or(z.literal("")).nullable(),
  dataJson: z.string().max(15000),
  published: z.boolean(),
  sortOrder: z.number().int().min(0).max(9999)
});

export async function saveCmsEntry(input: unknown) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  const parsed = entrySchema.safeParse(input);
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid entry");
  const database = getDatabase();
  if (!database) throw new Error("CMS database is not configured. Set DATABASE_URL and run pnpm db:push.");

  let data: Record<string, unknown>;
  try {
    const value: unknown = JSON.parse(parsed.data.dataJson || "{}");
    if (typeof value !== "object" || value === null || Array.isArray(value)) throw new Error("Expected an object");
    data = value as Record<string, unknown>;
  } catch {
    throw new Error("Extra fields must contain valid JSON.");
  }

  const values = {
    type: parsed.data.type,
    slug: parsed.data.slug,
    title: parsed.data.title,
    summary: parsed.data.summary || null,
    body: parsed.data.body || null,
    imageUrl: parsed.data.imageUrl || null,
    data,
    published: parsed.data.published,
    sortOrder: parsed.data.sortOrder,
    updatedAt: new Date()
  };

  await database.insert(cmsEntries).values(values).onConflictDoUpdate({
    target: [cmsEntries.type, cmsEntries.slug],
    set: values
  });

  revalidatePath("/", "layout");
  revalidatePath("/admin");
  return { success: true };
}

export async function removeCmsEntry(type: string, slug: string) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  const database = getDatabase();
  if (!database) throw new Error("CMS database is not configured.");
  await database.delete(cmsEntries).where(eq(cmsEntries.type, type));
  const rows = await database.select({ id: cmsEntries.id }).from(cmsEntries).where(eq(cmsEntries.slug, slug));
  if (rows.length) await database.delete(cmsEntries).where(eq(cmsEntries.id, rows[0].id));
  revalidatePath("/", "layout");
  revalidatePath("/admin");
  return { success: true };
}

export async function updateLeadStatus(id: string, status: string, adminNotes: string) {
  if (!(await isAdminAuthenticated())) throw new Error("Unauthorized");
  if (!["new", "contacted", "quoted", "won", "closed"].includes(status)) throw new Error("Invalid lead status");
  const database = getDatabase();
  if (!database) throw new Error("Database is not configured.");
  await database.update(leads).set({ status, adminNotes: adminNotes.slice(0, 5000) }).where(eq(leads.id, id));
  revalidatePath("/admin");
  return { success: true };
}
