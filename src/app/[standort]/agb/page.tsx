import { notFound } from "next/navigation";
import RechtsSeite from "@/components/RechtsSeite";
import { getStandortBySlug } from "@/lib/repositories/standorte";
import { agb } from "@/lib/content/rechtstexte";

export const dynamic = "force-dynamic";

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
