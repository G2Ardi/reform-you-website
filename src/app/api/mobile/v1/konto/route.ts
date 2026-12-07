import { prisma } from "@/lib/prisma";
import { pruefePasswort } from "@/lib/auth/password";
import { getAktiveKartenFuerKunde } from "@/lib/repositories/karten";
import { storniereBuchung } from "@/lib/repositories/buchungen";
import { berlinTeile } from "@/lib/zeit";
import { fehler, fehlerAus, ipAusAnfrage, kundeAusAnfrage, leseJson, ok, zuVieleVersuche } from "@/lib/mobile/api";
import { karteJson, kundeJson } from "@/lib/mobile/formate";

export const dynamic = "force-dynamic";

/** Profil, aktive Credits und ein offener Willkommenscode. */
export async function GET(req: Request) {
  try {
    const kunde = await kundeAusAnfrage(req);
    if (!kunde) return fehler("Bitte melde dich an.", 401);

    const [karten, code] = await Promise.all([
      getAktiveKartenFuerKunde(kunde.id),
      prisma.freikurs.findFirst({
        where: { kundeId: kunde.id, status: "OFFEN", gueltigBis: { gte: new Date() } },
        orderBy: { gueltigBis: "asc" },
      }),
    ]);

    return ok({
      kunde: kundeJson(kunde),
      credits: {
        gesamtRest: karten.reduce((summe, k) => summe + k.einheitenRest, 0),
        karten: karten.map(karteJson),
      },
      willkommenscode: code ? { code: code.code, gueltigBis: berlinTeile(code.gueltigBis).datum } : null,
    });
  } catch (e) {
    return fehlerAus(e);
  }
}

/**
 * Konto löschen (Pflicht im App Store, Regel 5.1.1 v). Zukünftige Buchungen
 * werden storniert, damit Plätze frei werden und die Warteliste informiert
 * wird. Danach werden Konto, Buchungen, Credits und Sitzungen entfernt.
 * Zahlungsbelege bleiben aus steuerlichen Gründen ohne Personenbezug erhalten.
 */
export async function DELETE(req: Request) {
  try {
    const kunde = await kundeAusAnfrage(req);
    if (!kunde) return fehler("Bitte melde dich an.", 401);

    if (zuVieleVersuche(`loeschen:${ipAusAnfrage(req)}:${kunde.id}`, 5)) {
      return fehler("Zu viele Versuche. Bitte warte einige Minuten.", 429);
    }
    const daten = await leseJson(req);
    const passwort = typeof daten.passwort === "string" ? daten.passwort : "";
    if (!passwort || !(await pruefePasswort(passwort, kunde.passwortHash))) {
      return fehler("Das Passwort ist falsch.", 403);
    }

    const offene = await prisma.buchung.findMany({
      where: { kundeId: kunde.id, status: { in: ["GEBUCHT", "WARTELISTE"] }, kursTermin: { beginn: { gt: new Date() } } },
      select: { id: true },
    });
    for (const b of offene) {
      await storniereBuchung({ buchungId: b.id, kundeId: kunde.id }).catch((e) => {
        console.error("[reform-you] Storno beim Konto-Löschen fehlgeschlagen:", e);
      });
    }

    // Offene Codes der Person werden gesperrt, sonst ließe sich ein Willkommenscode über ein
    // neues Konto mit anderer Handynummer nutzen. Die Handynummer bleibt erfasst, damit sie
    // keinen zweiten Willkommenscode bekommt. Der Personenbezug (Konto, E-Mail) entfällt.
    await prisma.freikurs.updateMany({ where: { kundeId: kunde.id, status: "OFFEN" }, data: { status: "GESPERRT" } });
    await prisma.freikurs.updateMany({ where: { kundeId: kunde.id }, data: { kundeId: null, email: null } });
    await prisma.kunde.delete({ where: { id: kunde.id } });
    return ok({ ok: true });
  } catch (e) {
    return fehlerAus(e);
  }
}
