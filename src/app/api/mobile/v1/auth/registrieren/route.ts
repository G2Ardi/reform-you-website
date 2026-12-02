import { registriereKunde } from "@/lib/repositories/kunden";
import { erstelleWillkommenscodeFuerNeueKundin } from "@/lib/repositories/freikurse";
import { istWegwerfAdresse } from "@/lib/wegwerf-mail";
import { erstelleApiToken, fehler, fehlerAus, ipAusAnfrage, leseJson, ok, text, zuVieleVersuche } from "@/lib/mobile/api";
import { kundeJson } from "@/lib/mobile/formate";

export const dynamic = "force-dynamic";

/** Konto anlegen. Dieselben Regeln wie auf der Website, inklusive Willkommenscode. */
export async function POST(req: Request) {
  try {
    if (zuVieleVersuche(`reg:${ipAusAnfrage(req)}`, 10, 60 * 60_000)) {
      return fehler("Zu viele Registrierungen. Bitte versuche es später noch einmal.", 429);
    }
    const d = await leseJson(req);
    const name = text(d.name);
    const email = text(d.email);
    const telefon = text(d.telefon);
    const strasse = text(d.strasse);
    const plz = text(d.plz);
    const ort = text(d.ort);
    const passwort = typeof d.passwort === "string" ? d.passwort : "";

    if (!name || !email || !telefon || !strasse || !plz || !ort || !passwort) {
      return fehler("Bitte alle Felder ausfüllen.");
    }
    if (telefon.replace(/\D/g, "").length < 6) return fehler("Bitte eine gültige Handynummer angeben.");
    if (passwort.length < 8) return fehler("Das Passwort muss mindestens 8 Zeichen haben.");
    if (d.agb !== true) return fehler("Bitte den AGB zustimmen, sonst ist keine Buchung möglich.");
    if (d.mindestalter !== true) {
      return fehler("Bitte bestätigen, dass du mindestens 16 Jahre alt bist (ggf. mit einem Elternteil).");
    }
    if (istWegwerfAdresse(email)) {
      return fehler("Bitte eine echte E-Mail-Adresse verwenden. Wegwerf-Adressen werden nicht akzeptiert.");
    }

    let kunde;
    try {
      kunde = await registriereKunde({ name, email, passwort, telefon, strasse, plz, ort });
    } catch (e) {
      return fehler(e instanceof Error ? e.message : "Registrierung fehlgeschlagen.");
    }

    let willkommenscode: string | null = null;
    try {
      const code = await erstelleWillkommenscodeFuerNeueKundin(kunde);
      willkommenscode = code?.code ?? null;
    } catch (e) {
      console.error("[reform-you] Willkommenscode konnte nicht erzeugt werden:", e);
    }

    return ok({ token: await erstelleApiToken(kunde.id), kunde: kundeJson(kunde), willkommenscode }, 201);
  } catch (e) {
    return fehlerAus(e);
  }
}
