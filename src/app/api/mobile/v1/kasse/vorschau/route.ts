import { erstelleKasseUebersicht } from "@/lib/repositories/kasse";
import { fehler, fehlerAus, kundeAusAnfrage, leseJson, ok, text } from "@/lib/mobile/api";
import { leseKasseAuswahl } from "@/lib/mobile/kasse";

export const dynamic = "force-dynamic";

/**
 * Bezahlübersicht vor dem Kauf: Titel, Preis, Wirkung eines Gutschein- oder
 * Willkommenscodes. Body: { art, typ | kursTerminId, code? }
 */
export async function POST(req: Request) {
  try {
    const kunde = await kundeAusAnfrage(req);
    if (!kunde) return fehler("Bitte melde dich an.", 401);

    const d = await leseJson(req);
    const auswahl = leseKasseAuswahl(d);
    if (!auswahl) return fehler("Die Auswahl ist ungültig.");

    const u = await erstelleKasseUebersicht(auswahl, text(d.code));
    return ok({
      titel: u.titel,
      beschreibung: u.beschreibung,
      gesamtCent: u.gesamtCent,
      zuZahlenCent: u.zuZahlenCent,
      gutschein: u.gutschein,
      freikurs: u.freikurs,
      codeFehler: u.gutscheinFehler,
    });
  } catch (e) {
    return fehlerAus(e);
  }
}
