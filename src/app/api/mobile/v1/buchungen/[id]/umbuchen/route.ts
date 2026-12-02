import { umbucheBuchung } from "@/lib/repositories/buchungen";
import { getEinstellungen } from "@/lib/repositories/einstellungen";
import { buchungJson } from "@/lib/mobile/formate";
import { fehler, fehlerAus, kundeAusAnfrage, leseJson, ok, text } from "@/lib/mobile/api";

export const dynamic = "force-dynamic";

/** Buchung auf einen anderen Termin verschieben (nur vor Ablauf der Stornofrist). Body: { neuerKursTerminId }.
 * Es entsteht eine neue Buchung, die Antwort enthält sie. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const kunde = await kundeAusAnfrage(req);
    if (!kunde) return fehler("Bitte melde dich an.", 401);
    const { id } = await params;
    const d = await leseJson(req);
    const neuerKursTerminId = text(d.neuerKursTerminId);
    if (!neuerKursTerminId) return fehler("Es wurde kein neuer Termin angegeben.");

    const neu = await umbucheBuchung({ buchungId: id, kundeId: kunde.id, neuerKursTerminId });
    const einstellungen = await getEinstellungen();
    return ok({
      ok: true,
      buchung: buchungJson(neu, einstellungen.stornoFristStunden),
      meldung: "Verschoben. Du bekommst eine neue Bestätigung per E-Mail.",
    });
  } catch (e) {
    return fehlerAus(e);
  }
}
