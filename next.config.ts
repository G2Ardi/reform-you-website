import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Schlanker Server fuer den Betrieb im eigenen Rechenzentrum (Docker), siehe
  // BETRIEB.md. Auf Vercel hat die Einstellung keine Wirkung.
  output: "standalone",
  // Feste Projektwurzel, damit der Standalone-Server immer unter
  // .next/standalone/server.js liegt, auch wenn ueber dem Projekt weitere
  // Lockfiles liegen.
  outputFileTracingRoot: path.resolve(process.cwd()),
  // Mobile Schnittstelle der App: Die Anmeldung laeuft ueber ein Token im
  // Header, nicht ueber Cookies. Deshalb darf jede Herkunft zugreifen, das
  // ist nur fuer Tests der App im Browser noetig (native Apps kennen kein CORS).
  async headers() {
    return [
      {
        source: "/api/mobile/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, DELETE, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "Authorization, Content-Type" },
          { key: "Access-Control-Max-Age", value: "86400" },
        ],
      },
    ];
  },
};

export default nextConfig;
