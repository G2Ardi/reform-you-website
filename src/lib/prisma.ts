import { PrismaClient } from "@prisma/client";

/**
 * Singleton-Client, der in der Next.js-Entwicklungsumgebung nicht bei jedem
 * Hot-Reload neu aufgebaut wird. Siehe
 * https://www.prisma.io/docs/guides/nextjs
 */
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Auf Vercel startet jede Anfrage unter Last eine eigene Instanz. Die kostenlose
 * Test-Datenbank erlaubt nur wenige Verbindungen, deshalb bekommt jede Instanz
 * dort genau eine. Im Rechenzentrum läuft ein einziger Server, dort gilt die
 * Standardgröße des Pools (oder ein connection_limit in der DATABASE_URL).
 */
function datenbankUrl(): string | undefined {
  const url = process.env.DATABASE_URL;
  if (!url || !process.env.VERCEL || url.includes("connection_limit")) return undefined;
  return `${url}${url.includes("?") ? "&" : "?"}connection_limit=1&pool_timeout=30`;
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasourceUrl: datenbankUrl(),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
