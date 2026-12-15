import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { organisationJsonLd } from "@/lib/seo";
import StandortPicker from "@/components/StandortPicker";
import { getAlleStandorte } from "@/lib/repositories/standorte";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const titel = "Reform You Pilates Studio | Wassenberg und Wegberg";
  const beschreibung =
    "Reformer Pilates in kleinen Gruppen an zwei Standorten: Wassenberg und Wegberg. Standort wählen, Kursplan ansehen und online buchen.";
  return {
    title: { absolute: titel },
    description: beschreibung,
    alternates: { canonical: "/" },
    openGraph: { title: titel, description: beschreibung, url: "/", siteName: "Reform You Pilates Studio", locale: "de_DE", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Reform You Pilates Studio" }] },
    twitter: { card: "summary_large_image", title: titel, description: beschreibung, images: ["/og.png"] },
  };
}

/**
 * Startseite = Standortwahl. Sie erscheint bei jedem Besuch, es gibt keine
 * automatische Weiterleitung mehr. Auf dem Handy stehen beide Standorte
 * nebeneinander und passen ohne Scrollen auf den Bildschirm.
 */
export default async function StandortauswahlPage() {
  const standorte = await getAlleStandorte();

  return (
    <>
      <Header standort={null} solid />
      <JsonLd daten={organisationJsonLd(standorte)} />
      <main id="inhalt" className="picker-page">
        <div className="shell">
          <div className="picker-intro">
            <p className="tag">Reform You Pilates Studio</p>
            <h1 className="t-2">Welcher Standort?</h1>
          </div>
          <StandortPicker
            standorte={standorte.map((s) => ({
              slug: s.slug,
              name: s.name,
              hinweis: s.hinweis,
            }))}
          />
        </div>
      </main>
      <footer className="foot" style={{ paddingBlock: "var(--s3)" }}>
        <div className="shell">
          <div className="foot-end">
            <p>&copy; 2026 Reform You Pilates Studio</p>
            <ul>
              <li>
                <Link href="/wassenberg/impressum">Impressum</Link>
              </li>
              <li>
                <Link href="/wassenberg/agb">AGB</Link>
              </li>
              <li>
                <Link href="/wassenberg/datenschutz">Datenschutz</Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
