import path from "node:path";
import type { NextConfig } from "next";

const produktion = process.env.NODE_ENV === "production";

/**
 * Inhalts-Sicherheitsrichtlinie. Skripte und Stile brauchen 'unsafe-inline',
 * weil Next.js seine Daten als Inline-Skript einbettet. Alles andere kommt nur
 * von der eigenen Adresse. form-action erlaubt Stripe, weil der Kauf nach dem
 * Formular zur Zahlungsseite von Stripe weiterleitet.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "manifest-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' https://checkout.stripe.com",
  "object-src 'none'",
].join("; ");

const sicherheit = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(self)" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  ...(produktion
    ? [
        { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        { key: "Content-Security-Policy", value: csp },
      ]
    : []),
];

const langeAblage = "public, max-age=2592000, stale-while-revalidate=86400";

const nextConfig: NextConfig = {
  // Schlanker Server fuer den Betrieb im eigenen Rechenzentrum (Docker), siehe
  // BETRIEB.md. Auf Vercel hat die Einstellung keine Wirkung.
  output: "standalone",
  // Feste Projektwurzel, damit der Standalone-Server immer unter
  // .next/standalone/server.js liegt, auch wenn ueber dem Projekt weitere
  // Lockfiles liegen.
  outputFileTracingRoot: path.resolve(process.cwd()),
  // Kein Hinweis auf die verwendete Technik im Antwort-Kopf.
  poweredByHeader: false,
  compress: true,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Optimierte Bilder lange zwischenspeichern, Dateinamen ändern sich bei neuen Fotos.
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [
      { source: "/:path*", headers: sicherheit },
      // Bilder, Logo und Symbole ändern sich selten: lange zwischenspeichern.
      { source: "/bilder/:path*", headers: [{ key: "Cache-Control", value: langeAblage }] },
      { source: "/logo/:path*", headers: [{ key: "Cache-Control", value: langeAblage }] },
      { source: "/icon-:size.png", headers: [{ key: "Cache-Control", value: langeAblage }] },
      // Mobile Schnittstelle der App: Die Anmeldung laeuft ueber ein Token im
      // Header, nicht ueber Cookies. Deshalb darf jede Herkunft zugreifen, das
      // ist nur fuer Tests der App im Browser noetig (native Apps kennen kein CORS).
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
