import { prisma } from "@/lib/prisma";
import { fehler, fehlerAus, kundeAusAnfrage, ok } from "@/lib/mobile/api";
import { terminJson } from "@/lib/mobile/formate";

export const dynamic = "force-dynamic";

/** Ein einzelner Termin, z. B. für Links aus Mails oder Mitteilungen. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const kunde = await kundeAusAnfrage(req);
    const termin = await prisma.kursTermin.findUnique({
      where: { id },
      include: { kurs: true, standort: true, buchungen: { select: { id: true, status: true, kundeId: true } } },
    });
    if (!termin) return fehler("Termin nicht gefunden.", 404);
    return ok({ termin: terminJson(termin, kunde?.id) });
  } catch (e) {
    return fehlerAus(e);
  }
}
