import { stripeAktiv } from "@/lib/stripe";
import { BuchungsFehler } from "@/lib/repositories/buchungen";
import { erstelleKasseUebersicht, fuehreKaufDurch } from "@/lib/repositories/kasse";
import { GutscheinFehler } from "@/lib/repositories/gutscheine";
import { pruefeEinzelstundeBuchbar, starteCheckout } from "@/lib/repositories/stripe-bestellungen";
import { ermittleOrigin, fehler, fehlerAus, kundeAusAnfrage, leseJson, ok, text } from "@/lib/mobile/api";
import { leseKasseAuswahl } from "@/lib/mobile/kasse";

export const dynamic = "force-dynamic";

/**
 * Kaufen: Credits oder Einzelstunde. Body: { art, typ | kursTerminId, code?, standort }
 *
 * Antwort mit { zahlungUrl }: Die App öffnet die Stripe-Zahlungsseite im
 * Browserfenster. Antwort mit { erledigt: true }: Es war keine Zahlung nötig
 * (Willkommenscode, Gutschein deckt alles) oder der Testmodus ist aktiv.
 * Waren und Leistungen werden außerhalb der App genutzt (Kurse im Studio),
 * deshalb läuft die Zahlung über Stripe und nicht über In-App-Käufe.
 */
export async function POST(req: Request) {
  try {
    const kunde = await kundeAusAnfrage(req);
    if (!kunde) return fehler("Bitte melde dich an.", 401);

    const d = await leseJson(req);
    const auswahl = leseKasseAuswahl(d);
    if (!auswahl) return fehler("Die Auswahl ist ungültig.");
    const code = text(d.code);
    const standortSlug = text(d.standort) || "wassenberg";
    // Rückkehradresse der App (nur App-Schemas), damit die Zahlungsseite zurück in die App leiten kann
    const rueckkehr = /^(reformyou|exp|exps):[/][/][A-Za-z0-9.:_/-]{0,150}$/.test(text(d.rueckkehr)) ? text(d.rueckkehr) : "";
    const rParam = rueckkehr ? `r=${encodeURIComponent(rueckkehr)}` : "";

    const u = await erstelleKasseUebersicht(auswahl, code);
    if (u.gutscheinFehler) throw new GutscheinFehler(u.gutscheinFehler);

    if (stripeAktiv() && u.zuZahlenCent > 0) {
      if (auswahl.art === "einzel") await pruefeEinzelstundeBuchbar(kunde.id, auswahl.kursTerminId);
      const zahlungUrl = await starteCheckout({
        kundeId: kunde.id,
        kundenEmail: kunde.email,
        standortSlug,
        daten:
          auswahl.art === "credits"
            ? { art: "CREDITS", typ: auswahl.typ }
            : { art: "EINZELSTUNDE", kursTerminId: auswahl.kursTerminId },
        titel: u.titel,
        beschreibung: u.beschreibung,
        gesamtCent: u.gesamtCent,
        gutscheinCode: u.gutschein?.code ?? null,
        gutscheinAbzugCent: u.gutschein?.abzugCent ?? 0,
        origin: ermittleOrigin(req),
        abbruchPfad: `/app/zahlung?abgebrochen=1${rParam ? `&${rParam}` : ""}`,
        erfolgPfad: `/app/zahlung${rParam ? `?${rParam}` : ""}`,
      });
      return ok({ zahlungUrl });
    }

    const ergebnis = await fuehreKaufDurch(kunde.id, auswahl, code);
    return ok({ erledigt: true, art: ergebnis.art });
  } catch (e) {
    if (e instanceof BuchungsFehler || e instanceof GutscheinFehler) return fehler(e.message);
    return fehlerAus(e, "Der Kauf ist fehlgeschlagen. Es wurde nichts berechnet.");
  }
}
