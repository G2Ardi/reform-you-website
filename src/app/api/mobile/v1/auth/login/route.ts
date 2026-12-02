import { findeKundeNachEmail } from "@/lib/repositories/kunden";
import { pruefePasswort } from "@/lib/auth/password";
import { erstelleApiToken, fehler, fehlerAus, ipAusAnfrage, leseJson, ok, text, zuVieleVersuche } from "@/lib/mobile/api";
import { kundeJson } from "@/lib/mobile/formate";

export const dynamic = "force-dynamic";

/** Anmelden mit E-Mail und Passwort. Antwort: Token für alle weiteren Aufrufe. */
export async function POST(req: Request) {
  try {
    const daten = await leseJson(req);
    const email = text(daten.email).toLowerCase();
    const passwort = typeof daten.passwort === "string" ? daten.passwort : "";
    if (!email || !passwort) return fehler("Bitte E-Mail und Passwort eingeben.");

    if (zuVieleVersuche(`login:${ipAusAnfrage(req)}:${email}`)) {
      return fehler("Zu viele Versuche. Bitte warte einige Minuten und versuche es dann noch einmal.", 429);
    }

    const kunde = await findeKundeNachEmail(email);
    if (!kunde || !(await pruefePasswort(passwort, kunde.passwortHash))) {
      return fehler("E-Mail oder Passwort ist falsch.", 401);
    }
    return ok({ token: await erstelleApiToken(kunde.id), kunde: kundeJson(kunde) });
  } catch (e) {
    return fehlerAus(e);
  }
}
