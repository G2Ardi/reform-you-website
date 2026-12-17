import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RechtsSeite from "@/components/RechtsSeite";
import { getStandortBySlug } from "@/lib/repositories/standorte";
import { kontoLoeschen } from "@/lib/content/rechtstexte";
import { metaFuer } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ standort: string }> }): Promise<Metadata> {
  const { standort } = await params;
  return metaFuer(standort, "konto-loeschen");
}

export default async function KontoLoeschenPage({ params }: { params: Promise<{ standort: string }> }) {
  const { standort: slug } = await params;
  const standort = await getStandortBySlug(slug);
  if (!standort) notFound();
  return (
    <RechtsSeite
      standort={standort}
      titel="Konto löschen"
      einleitung="Du kannst dein Konto jederzeit löschen, in der App oder per E-Mail."
      abschnitte={kontoLoeschen}
    />
  );
}
