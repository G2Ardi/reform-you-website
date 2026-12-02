import { getBuchungMitBezug, getUmbuchOptionen } from "@/lib/repositories/buchungen";
import { fehler, fehlerAus, kundeAusAnfrage, ok } from "@/lib/mobile/api";
import { terminJson } from "@/lib/mobile/formate";

export const dynamic = "force-dynamic";

/** Termine, auf die diese Buchung ohne Aufpreis verschoben werden kann. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const kunde = await kundeAusAnfrage(req);
    if (!kunde) return fehler("Bitte melde dich an.", 401);
    const { id } = await params;

    const buchung = await getBuchungMitBezug(id);
    if (!buchung || buchung.kundeId !== kunde.id) return fehler("Buchung nicht gefunden.", 404);

    const optionen = await getUmbuchOptionen(id);
    return ok({ termine: optionen.map((t) => terminJson(t, kunde.id)) });
  } catch (e) {
    return fehlerAus(e);
  }
}
