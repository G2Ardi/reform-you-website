import "server-only";
import type { Karte, Kunde } from "@prisma/client";
import { berlinTeile } from "@/lib/zeit";
import { stornoFristEnde } from "@/lib/repositories/buchungen";
import { zaehleGebuchtePlaetze } from "@/lib/repositories/kurstermine";

/**
 * JSON-Formen der mobilen Schnittstelle. Hier steht, was die App zu sehen
 * bekommt: Zeiten sind schon als Berliner Datum und Uhrzeit aufbereitet,
 * damit die App keine Zeitzonen rechnen muss.
 */

export const KARTEN_LABEL: Record<string, string> = {
  FUENFER: "5 Credits",
  ZEHNER: "10 Credits",
  GUTHABEN: "Guthaben",
};

interface TerminQuelle {
  id: string;
  beginn: Date;
  ende: Date;
  kapazitaet: number;
  status: string;
  trainerName: string | null;
  kurs: { slug: string; name: string; dauerMinuten: number | null; preisEinzelCent: number; karteGueltig: boolean; hinweis: string | null };
  standort: { slug: string; name: string };
  buchungen: { status: string; kundeId: string; id: string }[];
}

export function terminJson(t: TerminQuelle, kundeId?: string) {
  const von = berlinTeile(t.beginn);
  const bis = berlinTeile(t.ende);
  const frei = Math.max(0, t.kapazitaet - zaehleGebuchtePlaetze(t.buchungen));
  const meine = kundeId
    ? t.buchungen.find((b) => b.kundeId === kundeId && (b.status === "GEBUCHT" || b.status === "WARTELISTE"))
    : undefined;
  return {
    id: t.id,
    datum: von.datum,
    beginn: von.zeit,
    ende: bis.zeit,
    beginnIso: t.beginn.toISOString(),
    kapazitaet: t.kapazitaet,
    frei,
    voll: frei <= 0,
    ausgefallen: t.status !== "AKTIV",
    trainerName: t.trainerName,
    kurs: {
      slug: t.kurs.slug,
      name: t.kurs.name,
      dauerMinuten: t.kurs.dauerMinuten,
      preisEinzelCent: t.kurs.preisEinzelCent,
      mitCredits: t.kurs.karteGueltig,
      hinweis: t.kurs.hinweis,
    },
    standort: { slug: t.standort.slug, name: t.standort.name },
    meineBuchung: meine ? { id: meine.id, status: meine.status } : null,
  };
}

export function karteJson(k: Karte) {
  return {
    id: k.id,
    typ: k.typ,
    label: KARTEN_LABEL[k.typ] ?? k.typ,
    rest: k.einheitenRest,
    gesamt: k.einheitenGesamt,
    gueltigBis: berlinTeile(k.gueltigBis).datum,
    abgelaufen: k.gueltigBis < new Date(),
  };
}

export function kundeJson(k: Kunde) {
  return {
    id: k.id,
    name: k.name,
    email: k.email,
    telefon: k.telefon,
    strasse: k.strasse,
    plz: k.plz,
    ort: k.ort,
  };
}

interface BuchungQuelle {
  id: string;
  status: string;
  zahlungsart: string;
  gratis: boolean;
  wartelistePosition: number | null;
  kursTermin: Omit<TerminQuelle, "buchungen">;
}

export function buchungJson(b: BuchungQuelle, fristStunden: number) {
  const t = b.kursTermin;
  const frist = stornoFristEnde(t.beginn, fristStunden);
  const zukunft = t.beginn.getTime() > Date.now();
  const aktiv = b.status === "GEBUCHT" || b.status === "WARTELISTE";
  const von = berlinTeile(t.beginn);
  const bis = berlinTeile(t.ende);
  const fristTeile = berlinTeile(frist);
  return {
    id: b.id,
    status: b.status,
    zahlung: b.gratis ? "GRATIS" : b.zahlungsart === "KARTE" ? "CREDITS" : "EINZELSTUNDE",
    wartelistePosition: b.wartelistePosition,
    datum: von.datum,
    beginn: von.zeit,
    ende: bis.zeit,
    kursName: t.kurs.name,
    standort: { slug: t.standort.slug, name: t.standort.name },
    trainerName: t.trainerName,
    ausgefallen: t.status !== "AKTIV",
    zukunft,
    fristEnde: { datum: fristTeile.datum, zeit: fristTeile.zeit },
    fristAbgelaufen: new Date() >= frist,
    kannStornieren: aktiv && zukunft,
    kannVerschieben: b.status === "GEBUCHT" && zukunft && new Date() < frist,
  };
}
