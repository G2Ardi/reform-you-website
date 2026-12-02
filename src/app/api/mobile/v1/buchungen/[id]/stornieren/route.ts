import { storniereBuchung } from "@/lib/repositories/buchungen";
import { fehler, fehlerAus, kundeAusAnfrage, ok } from "@/lib/mobile/api";

export const dynamic = "force-dynamic";

/** Eigene Buchung stornieren. Nach Ablauf der Frist erlaubt, aber ohne Gutschrift. */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const kunde = await kundeAusAnfrage(req);
    if (!kunde) return fehler("Bitte melde dich an.", 401);
    const { id } = await params;

    const { gutschrift, nachFrist } = await storniereBuchung({ buchungId: id, kundeId: kunde.id });
    const meldung =
      !gutschrift && nachFrist
        ? "Storniert, ohne Gutschrift, weil die Stornofrist abgelaufen war."
        : gutschrift
          ? "Storniert, die Gutschrift ist auf deinem Konto."
          : "Storniert.";
    return ok({ ok: true, meldung });
  } catch (e) {
    return fehlerAus(e);
  }
}
