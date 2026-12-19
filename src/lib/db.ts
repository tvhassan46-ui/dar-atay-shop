import { Pool } from "pg";

/**
 * Server-only database access.
 * Import this file only from server code (server components, route handlers,
 * server actions). Never from a "use client" file.
 *
 * One pool per process. Next.js reloads modules in dev, so the pool lives on
 * globalThis to keep a single set of connections.
 */
const globalForDb = globalThis as typeof globalThis & { pgPool?: Pool };

export function getPool(): Pool {
  if (!globalForDb.pgPool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is not set");
    }
    globalForDb.pgPool = new Pool({ connectionString, max: 5 });
  }
  return globalForDb.pgPool;
}
