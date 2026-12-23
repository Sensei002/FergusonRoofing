import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "@/db/schema";

function createDatabase(url: string) {
  const client = postgres(url, {
    max: 1,
    prepare: false,
    idle_timeout: 20,
    connect_timeout: 10
  });
  return drizzle(client, { schema });
}

type Database = ReturnType<typeof createDatabase>;
const globalForDatabase = globalThis as typeof globalThis & { fergusonDatabase?: Database };

export function getDatabase(): Database | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!globalForDatabase.fergusonDatabase) globalForDatabase.fergusonDatabase = createDatabase(url);
  return globalForDatabase.fergusonDatabase;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}
