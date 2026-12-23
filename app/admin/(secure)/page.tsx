import { AdminDashboard } from "@/components/admin-dashboard";
import { getAllAdminEntries } from "@/lib/content";
import { getRecentLeads } from "@/lib/admin-data";
import { isDatabaseConfigured } from "@/lib/db";

export const metadata = { title: "Website manager | Ferguson Roofing", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const [entries, leads] = await Promise.all([getAllAdminEntries(), getRecentLeads()]);
  return <AdminDashboard initialEntries={entries} initialLeads={leads} databaseConfigured={isDatabaseConfigured()} />;
}
