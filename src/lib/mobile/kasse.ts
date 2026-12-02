import "server-only";
import { CREDITS_KATALOG, type KaufbareCredits } from "@/lib/credits";
import type { KasseAuswahl } from "@/lib/repositories/kasse";
import { text } from "@/lib/mobile/api";

/** Liest die Auswahl aus dem JSON-Body: { art: "credits", typ } oder { art: "einzel", kursTerminId }. */
export function leseKasseAuswahl(d: Record<string, unknown>): KasseAuswahl | null {
  const art = text(d.art);
  if (art === "credits") {
    const typ = text(d.typ) as KaufbareCredits;
    return typ in CREDITS_KATALOG ? { art: "credits", typ } : null;
  }
  if (art === "einzel") {
    const kursTerminId = text(d.kursTerminId);
    return kursTerminId ? { art: "einzel", kursTerminId } : null;
  }
  return null;
}
