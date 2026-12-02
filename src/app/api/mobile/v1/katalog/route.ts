import { getAlleStandorte } from "@/lib/repositories/standorte";
import { getEinstellungen } from "@/lib/repositories/einstellungen";
import { CREDITS_KATALOG, GUTSCHEIN_GUELTIGKEIT_JAHRE } from "@/lib/credits";
import { fehlerAus, ok } from "@/lib/mobile/api";

export const dynamic = "force-dynamic";

/**
 * Alles, was die App beim Start braucht und sich selten ändert: Standorte
 * mit Kursen, Credits-Pakete und Regeln. Öffentlich, ohne Anmeldung.
 */
export async function GET() {
  try {
    const [standorte, einstellungen] = await Promise.all([getAlleStandorte(), getEinstellungen()]);
    return ok({
      standorte: standorte.map((s) => ({
        slug: s.slug,
        name: s.name,
        strasse: s.strasse,
        plz: s.plz,
        ort: s.ort,
        telefon: s.telefon,
        email: s.email,
        hinweis: s.hinweis,
        kurse: s.kurse
          .filter((k) => k.aktiv !== false)
          .map((k) => ({
            slug: k.slug,
            name: k.name,
            dauerMinuten: k.dauerMinuten,
            beschreibung: k.beschreibung,
            hinweis: k.hinweis,
            preisEinzelCent: k.preisEinzelCent,
            mitCredits: k.karteGueltig,
          })),
      })),
      credits: Object.entries(CREDITS_KATALOG).map(([typ, v]) => ({
        typ,
        label: v.label,
        einheiten: v.einheiten,
        preisCent: v.preisCent,
        laufzeitMonate: v.laufzeitMonate,
      })),
      regeln: {
        stornoFristStunden: einstellungen.stornoFristStunden,
        gutscheinGueltigkeitJahre: GUTSCHEIN_GUELTIGKEIT_JAHRE,
        willkommenscodeAktiv: einstellungen.willkommenscodeAktiv,
      },
    });
  } catch (e) {
    return fehlerAus(e);
  }
}
