import { prisma } from "@/lib/prisma";
import { BuchungsFehler, erstelleBuchung, getBuchungenFuerKunde } from "@/lib/repositories/buchungen";
import { getAktiveKartenFuerKunde } from "@/lib/repositories/karten";
import { getEinstellungen } from "@/lib/repositories/einstellungen";
import { fehler, fehlerAus, kundeAusAnfrage, leseJson, ok, text } from "@/lib/mobile/api";
import { buchungJson } from "@/lib/mobile/formate";

export const dynamic = "force-dynamic";

/** Eigene Buchungen: kommende zuerst nach Datum aufsteigend, danach die Vergangenheit. */
export async function GET(req: Request) {
  try {
    const kunde = await kundeAusAnfrage(req);
    if (!kunde) return fehler("Bitte melde dich an.", 401);

    const [buchungen, einstellungen] = await Promise.all([getBuchungenFuerKunde(kunde.id), getEinstellungen()]);
    const alle = buchungen.map((b) => buchungJson(b, einstellungen.stornoFristStunden));

    const kommend = alle
      .filter((b) => b.zukunft && (b.status === "GEBUCHT" || b.status === "WARTELISTE"))
      .sort((a, b) => `${a.datum} ${a.beginn}`.localeCompare(`${b.datum} ${b.beginn}`));
    const vergangen = alle.filter((b) => !kommend.includes(b)).slice(0, 40);

    return ok({ kommend, vergangen });
  } catch (e) {
    return fehlerAus(e);
  }
}

/**
 * Buchen mit Credits oder auf die Warteliste.
 * Body: { kursTerminId, modus: "CREDITS" | "WARTELISTE" }
 * Die passenden Credits wählt der Server (die am frühesten ablaufenden zuerst).
 * Eine Einzelstunde wird über die Kasse bezahlt (/kasse/kaufen), nicht hier.
 */
export async function POST(req: Request) {
  try {
    const kunde = await kundeAusAnfrage(req);
    if (!kunde) return fehler("Bitte melde dich an.", 401);

    const d = await leseJson(req);
    const kursTerminId = text(d.kursTerminId);
    const modus = text(d.modus) === "WARTELISTE" ? "WARTELISTE" : "CREDITS";
    if (!kursTerminId) return fehler("Es wurde kein Termin angegeben.");

    let karteId: string | undefined;
    if (modus === "CREDITS") {
      const termin = await prisma.kursTermin.findUnique({
        where: { id: kursTerminId },
        include: { kurs: true, buchungen: { select: { status: true } } },
      });
      if (!termin) return fehler("Termin nicht gefunden.", 404);
      const belegt = termin.buchungen.filter((b) => b.status === "GEBUCHT" || b.status === "ANWESEND").length;
      if (termin.kapazitaet - belegt > 0) {
        const karten = await getAktiveKartenFuerKunde(kunde.id);
        const passend = karten.find((k) => k.typ === "GUTHABEN" || termin.kurs.karteGueltig);
        if (!passend) {
          return fehler(
            termin.kurs.karteGueltig
              ? "Du hast keine gültigen Credits. Kaufe Credits oder buche eine Einzelstunde."
              : "Dieser Kurs lässt sich nicht mit Credits buchen. Bitte als Einzelstunde buchen.",
          );
        }
        karteId = passend.id;
      }
    }

    const buchung = await erstelleBuchung({
      kundeId: kunde.id,
      kursTerminId,
      zahlungsart: modus === "WARTELISTE" ? "EINZELZAHLUNG" : "KARTE",
      karteId,
    });

    const [voll, einstellungen] = await Promise.all([
      prisma.buchung.findUnique({
        where: { id: buchung.id },
        include: { kursTermin: { include: { kurs: true, standort: true } } },
      }),
      getEinstellungen(),
    ]);
    if (!voll) return fehler("Die Buchung wurde angelegt, konnte aber nicht geladen werden.", 500);

    return ok(
      {
        buchung: buchungJson(voll, einstellungen.stornoFristStunden),
        meldung:
          voll.status === "WARTELISTE"
            ? "Du stehst auf der Warteliste. Sobald ein Platz frei wird, bekommst du eine E-Mail."
            : "Gebucht. Du bekommst gleich eine Bestätigung per E-Mail.",
      },
      201,
    );
  } catch (e) {
    if (e instanceof BuchungsFehler) return fehler(e.message);
    return fehlerAus(e);
  }
}
