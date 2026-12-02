import { prisma } from "@/lib/prisma";
import { addTageZuDatum, berlinZuDate, heuteBerlin, istDatum } from "@/lib/zeit";
import { fehlerAus, kundeAusAnfrage, ok } from "@/lib/mobile/api";
import { terminJson } from "@/lib/mobile/formate";

export const dynamic = "force-dynamic";

/**
 * Kursplan. Parameter (alle optional):
 *  standort  Slug, sonst beide Standorte
 *  von       Datum JJJJ-MM-TT, Standard heute
 *  tage      Zeitraum in Tagen, Standard 28, höchstens 120
 * Mit Anmeldung enthält jeder Termin die eigene Buchung (meineBuchung).
 */
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const standort = url.searchParams.get("standort") ?? undefined;
    const vonParam = url.searchParams.get("von") ?? "";
    const von = istDatum(vonParam) ? vonParam : heuteBerlin();
    const tage = Math.min(120, Math.max(1, Number(url.searchParams.get("tage")) || 28));

    const ab = berlinZuDate(von, "00:00");
    const bis = berlinZuDate(addTageZuDatum(von, tage), "00:00");

    const kunde = await kundeAusAnfrage(req);
    const termine = await prisma.kursTermin.findMany({
      where: { beginn: { gte: ab, lt: bis }, ...(standort ? { standort: { slug: standort } } : {}) },
      include: { kurs: true, standort: true, buchungen: { select: { id: true, status: true, kundeId: true } } },
      orderBy: { beginn: "asc" },
    });

    return ok({ heute: heuteBerlin(), termine: termine.map((t) => terminJson(t, kunde?.id)) });
  } catch (e) {
    return fehlerAus(e);
  }
}
