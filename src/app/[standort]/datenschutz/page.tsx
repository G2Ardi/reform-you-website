import { notFound } from "next/navigation";
import RechtsSeite from "@/components/RechtsSeite";
import { getStandortBySlug } from "@/lib/repositories/standorte";
import { datenschutz } from "@/lib/content/rechtstexte";

export const dynamic = "force-dynamic";

export default async function DatenschutzPage({ params }: { params: Promise<{ standort: string }> }) {
  const { standort: slug } = await params;
  const standort = await getStandortBySlug(slug);
  if (!standort) notFound();
  return (
    <RechtsSeite
      standort={standort}
      titel="Datenschutzerklärung"
      einleitung="Reform You Pilates Studios, Wassenberg und Wegberg."
      abschnitte={datenschutz}
    />
  );
}
