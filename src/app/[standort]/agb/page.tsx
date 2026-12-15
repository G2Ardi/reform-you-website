import type { Metadata } from "next";
import { metaFuer } from "@/lib/seo";
import { notFound } from "next/navigation";
import RechtsSeite from "@/components/RechtsSeite";
import { getStandortBySlug } from "@/lib/repositories/standorte";
import { agb } from "@/lib/content/rechtstexte";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ standort: string }> }): Promise<Metadata> {
  const { standort } = await params;
  return metaFuer(standort, "agb");
}

export default async function AgbPage({ params }: { params: Promise<{ standort: string }> }) {
  const { standort: slug } = await params;
  const standort = await getStandortBySlug(slug);
  if (!standort) notFound();
  return (
    <RechtsSeite
      standort={standort}
      titel="Allgemeine Geschäftsbedingungen"
      einleitung="AGB der Reform You Pilates Studios für Buchungen über die Website und die App."
      abschnitte={agb}
    />
  );
}
