import { prisma } from "@/lib/prisma";
import { fehlerAus, ok, tokenAusAnfrage } from "@/lib/mobile/api";

export const dynamic = "force-dynamic";

/** Abmelden: das Token wird ungültig. */
export async function POST(req: Request) {
  try {
    const token = tokenAusAnfrage(req);
    if (token) await prisma.session.deleteMany({ where: { token } });
    return ok({ ok: true });
  } catch (e) {
    return fehlerAus(e);
  }
}
