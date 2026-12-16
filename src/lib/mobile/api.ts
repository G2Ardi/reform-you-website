import "server-only";
import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { BuchungsFehler } from "@/lib/repositories/buchungen";
import { GutscheinFehler } from "@/lib/repositories/gutscheine";
import { FreikursFehler } from "@/lib/repositories/freikurse";

/**
 * Gemeinsame Helfer für die mobile Schnittstelle (/api/mobile/v1) der App.
 *
 * Anders als die Website nutzt die App kein Cookie, sondern ein Token im
 * Header "Authorization: Bearer <token>". Das Token liegt in derselben
 * Session-Tabelle wie die Website-Sitzungen und gilt 90 Tage.
 *
 * Antworten sind immer JSON. Fehler haben die Form { fehler: "Text" }.
 */

const API_SESSION_TAGE = 90;

export function ok<T>(daten: T, status = 200) {
  return NextResponse.json(daten, { status, headers: { "Cache-Control": "no-store" } });
}

export function fehler(text: string, status = 400) {
  return NextResponse.json({ fehler: text }, { status, headers: { "Cache-Control": "no-store" } });
}

/** Bekannte Fachfehler als verständliche Meldung, alles andere als 500. */
export function fehlerAus(e: unknown, standardText = "Das hat nicht geklappt. Bitte versuche es noch einmal.") {
  if (e instanceof BuchungsFehler || e instanceof GutscheinFehler || e instanceof FreikursFehler) {
    return fehler(e.message, 400);
  }
  console.error("[reform-you] Mobile Schnittstelle:", e);
  return fehler(standardText, 500);
}

export async function erstelleApiToken(kundeId: string): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const ablaufDatum = new Date();
  ablaufDatum.setDate(ablaufDatum.getDate() + API_SESSION_TAGE);
  await prisma.session.create({ data: { token, kundeId, ablaufDatum } });
  return token;
}

export function tokenAusAnfrage(req: Request): string | null {
  const kopf = req.headers.get("authorization") ?? "";
  const treffer = /^Bearer\s+([A-Za-z0-9]{32,})$/.exec(kopf);
  return treffer ? treffer[1] : null;
}

/** Kunde zur Anfrage oder null, wenn kein gültiges Token mitgeschickt wurde. */
export async function kundeAusAnfrage(req: Request) {
  const token = tokenAusAnfrage(req);
  if (!token) return null;
  const session = await prisma.session.findUnique({ where: { token }, include: { kunde: true } });
  if (!session) return null;
  if (session.ablaufDatum < new Date()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }
  return session.kunde;
}

export async function leseJson(req: Request): Promise<Record<string, unknown>> {
  try {
    const daten = await req.json();
    return daten && typeof daten === "object" ? (daten as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

export function text(wert: unknown): string {
  return typeof wert === "string" ? wert.trim() : "";
}

/** Basisadresse der Website für die Rückkehr von Stripe. */
export function ermittleOrigin(req: Request): string {
  const gesetzt = process.env.SITE_URL ?? process.env.NEXT_PUBLIC_BASE_URL;
  if (gesetzt) return gesetzt.replace(/\/$/, "");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  const proto = req.headers.get("x-forwarded-proto") ?? (host?.startsWith("localhost") ? "http" : "https");
  if (host) return `${proto}://${host}`;
  return new URL(req.url).origin;
}

/**
 * Einfache Bremse gegen Passwort-Raten, im Arbeitsspeicher des Servers.
 * Pro Schlüssel (z. B. E-Mail plus IP) höchstens `max` Versuche je Zeitfenster.
 */
const versuche = new Map<string, { anzahl: number; bis: number }>();

export function zuVieleVersuche(schluessel: string, max = 8, fensterMs = 15 * 60_000): boolean {
  const jetzt = Date.now();
  const eintrag = versuche.get(schluessel);
  if (!eintrag || eintrag.bis < jetzt) {
    versuche.set(schluessel, { anzahl: 1, bis: jetzt + fensterMs });
    return false;
  }
  eintrag.anzahl += 1;
  return eintrag.anzahl > max;
}

export function ipAusAnfrage(req: Request): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unbekannt";
}
