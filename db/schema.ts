import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
  uniqueIndex,
  varchar
} from "drizzle-orm/pg-core";

export const cmsEntries = pgTable(
  "cms_entries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    type: varchar("type", { length: 40 }).notNull(),
    slug: varchar("slug", { length: 180 }).notNull(),
    title: varchar("title", { length: 240 }).notNull(),
    summary: text("summary"),
    body: text("body"),
    imageUrl: text("image_url"),
    data: jsonb("data").$type<Record<string, unknown>>().notNull().default({}),
    published: boolean("published").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
  },
  (table) => [
    uniqueIndex("cms_entries_type_slug_idx").on(table.type, table.slug),
    index("cms_entries_type_order_idx").on(table.type, table.sortOrder),
    index("cms_entries_published_idx").on(table.published)
  ]
);

export const leads = pgTable(
  "leads",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 180 }).notNull(),
    email: varchar("email", { length: 240 }).notNull(),
    phone: varchar("phone", { length: 80 }).notNull(),
    propertyType: varchar("property_type", { length: 80 }),
    service: varchar("service", { length: 120 }).notNull(),
    zipCode: varchar("zip_code", { length: 20 }),
    contactMethod: varchar("contact_method", { length: 40 }),
    message: text("message").notNull(),
    status: varchar("status", { length: 30 }).notNull().default("new"),
    adminNotes: text("admin_notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
  },
  (table) => [
    index("leads_status_created_idx").on(table.status, table.createdAt)
  ]
);

export type CmsEntryRow = typeof cmsEntries.$inferSelect;
export type LeadRow = typeof leads.$inferSelect;
