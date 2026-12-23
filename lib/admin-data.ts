import { desc } from "drizzle-orm";
import { leads } from "@/db/schema";
import { getDatabase } from "@/lib/db";
import type { Lead } from "@/lib/types";

export async function getRecentLeads(): Promise<Lead[]> {
  const database = getDatabase();
  if (!database) return [];
  try {
    const rows = await database.select().from(leads).orderBy(desc(leads.createdAt)).limit(100);
    return rows.map((row) => ({
      id: row.id, name: row.name, email: row.email, phone: row.phone,
      propertyType: row.propertyType, service: row.service, zipCode: row.zipCode,
      contactMethod: row.contactMethod, message: row.message, status: row.status,
      adminNotes: row.adminNotes, createdAt: row.createdAt.toISOString()
    }));
  } catch {
    return [];
  }
}
