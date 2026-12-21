import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Mailversand über nodemailer mit SMTP-Zugangsdaten aus Umgebungsvariablen.
 * Fehlen sie, crasht nichts: es wird einmal verständlich geloggt und der
 * Versand übersprungen, genau wie der bestehende Datenbank-Fallback das für
 * Prisma schon macht (siehe src/lib/repositories/standorte.ts).
 *
 * Alle Mails per "Sie"-Anrede, Absendername "Janina von Reform You".
 */

let transporter: Transporter | null | undefined;
let warnungGezeigt = false;

/**
 * Zwei Betriebsarten: mit Benutzer und Passwort (SMTP_USER und SMTP_PASS) oder
 * ohne Anmeldung, wenn der Mailanbieter den Server per IP-Adresse freigibt
 * (zum Beispiel der SMTP-Relay-Dienst von Google Workspace). Ein Benutzer
 * ohne Passwort ist unvollständig und wird nicht benutzt.
 */
function smtpKonfiguriert(): boolean {
  if (!process.env.SMTP_HOST) return false;
  const user = Boolean(process.env.SMTP_USER);
  const pass = Boolean(process.env.SMTP_PASS);
  return user === pass;
}

/** Rechnername für den EHLO, abgeleitet von der Adresse der Website. */
function heloName(): string {
  const basis = process.env.SITE_URL ?? process.env.NEXT_PUBLIC_BASE_URL ?? "https://reform-you.de";
  try {
    return new URL(basis).hostname;
  } catch {
    return "reform-you.de";
  }
}

function holeTransporter(): Transporter | null {
  if (transporter !== undefined) return transporter;

  if (!smtpKonfiguriert()) {
    if (!warnungGezeigt) {
      warnungGezeigt = true;
      console.warn(
        "[reform-you] Keine SMTP-Zugangsdaten hinterlegt (SMTP_HOST/SMTP_USER/SMTP_PASS " +
          "fehlen). Mailversand wird übersprungen. Siehe webapp/README.md.",
      );
    }
    transporter = null;
    return transporter;
  }

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    // Eigener Rechnername im EHLO. Ohne Angabe nimmt nodemailer bei einem Rechnernamen ohne Punkt
    // "[127.0.0.1]", und Google lehnt das mit "421 Try again later" ab.
    name: heloName(),
    ...(process.env.SMTP_USER ? { auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } } : {}),
  });
  return transporter;
}

export interface MailAnhang {
  filename: string;
  content: string;
  contentType?: string;
}

export async function sendeMail(params: {
  an: string;
  betreff: string;
  text: string;
  anhaenge?: MailAnhang[];
}): Promise<boolean> {
  const t = holeTransporter();
  if (!t) {
    console.log(`[reform-you] Mail übersprungen (kein SMTP): "${params.betreff}" an ${params.an}`);
    return false;
  }

  const from = process.env.SMTP_FROM ?? "Janina von Reform You <buchung@reform-you.de>";

  try {
    await t.sendMail({
      from,
      to: params.an,
      subject: params.betreff,
      text: params.text,
      attachments: params.anhaenge?.map((a) => ({
        filename: a.filename,
        content: a.content,
        contentType: a.contentType ?? "text/calendar",
      })),
    });
    return true;
  } catch (fehler) {
    console.error(`[reform-you] Mailversand fehlgeschlagen an ${params.an}:`, fehler);
    return false;
  }
}
