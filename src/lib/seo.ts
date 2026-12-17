import "server-only";
import type { Metadata } from "next";
import { getStandortBySlug } from "@/lib/repositories/standorte";

/**
 * Suchmaschinen- und Vorschau-Angaben je Seite: eindeutiger Titel (bis etwa
 * 60 Zeichen), eigene Beschreibung (70 bis 160 Zeichen), Canonical-Adresse,
 * Open Graph und Twitter. Jede Seite ruft metaFuer() in generateMetadata auf.
 */

/** Öffentliche Basisadresse der Website. Läuft zur Laufzeit, nicht beim Bauen. */
export function basisUrl(): string {
  const roh =
    process.env.SITE_URL ??
    process.env.NEXT_PUBLIC_BASE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://reform-you.de");
  return roh.replace(/\/$/, "");
}

export type Seite =
  | "start"
  | "kurse"
  | "studio"
  | "credits"
  | "gutschein"
  | "kontakt"
  | "buchen"
  | "agb"
  | "impressum"
  | "datenschutz"
  | "konto-loeschen";

const PFAD: Record<Seite, string> = {
  start: "",
  kurse: "/kurse",
  studio: "/studio",
  credits: "/credits",
  gutschein: "/gutschein",
  kontakt: "/kontakt",
  buchen: "/buchen",
  agb: "/agb",
  impressum: "/impressum",
  datenschutz: "/datenschutz",
  "konto-loeschen": "/konto-loeschen",
};

const TEXTE: Record<Seite, (ort: string) => { titel: string; beschreibung: string }> = {
  start: (o) => ({
    titel: `Reformer Pilates in ${o} | Reform You Pilates Studio`,
    beschreibung: `Reformer Pilates in kleinen Gruppen in ${o}. Persönliche Begleitung, Kurse für jedes Level und Online-Buchung mit Credits. Jetzt Platz sichern.`,
  }),
  kurse: (o) => ({
    titel: `Kurse in ${o} | Reform You Pilates Studio`,
    beschreibung: `Reformer Basics, Flow, Cardio mit Jumpboard, Deep Stretch und Pilates x Mommy & Mini in ${o}. Alle Kurse mit Dauer, Beschreibung und Einzelpreis.`,
  }),
  studio: (o) => ({
    titel: `Studio und Trainerin in ${o} | Reform You Pilates`,
    beschreibung: `Lerne das Reform You Pilates Studio in ${o} und Inhaberin Janina Conrady kennen: kleine Gruppen, persönliche Begleitung und eine ruhige Wohlfühlatmosphäre.`,
  }),
  credits: (o) => ({
    titel: `Credits und Preise in ${o} | Reform You Pilates`,
    beschreibung: `Kein Abo, keine Bindung: 5 oder 10 Credits für Reformer Pilates, an beiden Standorten einlösbar. Preise, Gültigkeit und Stornoregeln im Überblick.`,
  }),
  gutschein: () => ({
    titel: "Pilates Gutschein verschenken | Reform You Pilates Studio",
    beschreibung:
      "Schenke Zeit für den Körper: Wertgutschein für Reformer Pilates mit freiem Betrag und Wunschtermin. Der Code kommt per E-Mail und gilt an beiden Standorten.",
  }),
  kontakt: (o) => ({
    titel: `Kontakt und Anfahrt in ${o} | Reform You Pilates`,
    beschreibung: `So erreichst du das Reform You Pilates Studio in ${o}: Adresse, Telefon, E-Mail und Hinweise zur Anfahrt. Wir beantworten deine Fragen gern.`,
  }),
  buchen: (o) => ({
    titel: `Kurse buchen in ${o} | Reform You Pilates Studio`,
    beschreibung: `Kursplan für ${o} mit freien Plätzen: Tag und Kurs wählen, mit Credits oder als Einzelstunde buchen. Stornieren und verschieben bis 24 Stunden vorher.`,
  }),
  agb: (o) => ({
    titel: `AGB | Reform You Pilates Studio ${o}`,
    beschreibung: `Allgemeine Geschäftsbedingungen des Reform You Pilates Studios ${o}: Buchung, Credits, Gutscheine, Stornierung, Haftung und Studio-Regeln.`,
  }),
  impressum: (o) => ({
    titel: `Impressum | Reform You Pilates Studio ${o}`,
    beschreibung: `Impressum des Reform You Pilates Studios ${o}: Anbieter, Inhaberin Janina Conrady, Adressen der Standorte Wassenberg und Wegberg sowie Kontakt.`,
  }),
  "konto-loeschen": (o) => ({
    titel: `Konto löschen | Reform You Pilates Studio ${o}`,
    beschreibung: "So löschst du dein Konto bei Reform You: direkt in der App oder per E-Mail. Hier steht, was gelöscht wird und was wir aufbewahren müssen.",
  }),
  datenschutz: (o) => ({
    titel: `Datenschutzerklärung | Reform You Pilates ${o}`,
    beschreibung: `Datenschutzerklärung des Reform You Pilates Studios ${o}: welche Daten wir verarbeiten, wofür, wie lange und welche Rechte du hast.`,
  }),
};

export async function metaFuer(slug: string, seite: Seite): Promise<Metadata> {
  const standort = await getStandortBySlug(slug);
  const ort = standort?.name ?? "Wassenberg";
  const { titel, beschreibung } = TEXTE[seite](ort);
  const pfad = `/${slug}${PFAD[seite]}`;
  const bild = [{ url: "/og.png", width: 1200, height: 630, alt: "Reform You Pilates Studio" }];
  return {
    title: { absolute: titel },
    description: beschreibung,
    alternates: { canonical: pfad },
    openGraph: { title: titel, description: beschreibung, url: pfad, siteName: "Reform You Pilates Studio", locale: "de_DE", type: "website", images: bild },
    twitter: { card: "summary_large_image", title: titel, description: beschreibung, images: ["/og.png"] },
  };
}

/** Seiten ohne Suchmaschineneintrag: Konto, Kasse, Admin, App-Rückkehr. */
export const NICHT_INDEXIEREN: Metadata = { robots: { index: false, follow: false } };

interface StandortDaten {
  slug: string;
  name: string;
  strasse: string | null;
  plz: string | null;
  ort: string | null;
  telefon: string | null;
  email: string | null;
}

/** Ein Studio als lokales Unternehmen (schema.org ExerciseGym). */
export function standortJsonLd(s: StandortDaten) {
  const basis = basisUrl();
  return {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "@id": `${basis}/${s.slug}#studio`,
    name: `Reform You Pilates Studio ${s.name}`,
    description: "Reformer Pilates in kleinen Gruppen mit persönlicher Begleitung.",
    url: `${basis}/${s.slug}`,
    image: `${basis}/og.png`,
    logo: `${basis}/logo/reformyou-logo-dark.png`,
    ...(s.telefon ? { telephone: s.telefon } : {}),
    ...(s.email ? { email: s.email } : {}),
    ...(s.strasse && s.plz && s.ort
      ? { address: { "@type": "PostalAddress", streetAddress: s.strasse, postalCode: s.plz, addressLocality: s.ort, addressCountry: "DE" } }
      : {}),
    ...(s.strasse && s.plz && s.ort
      ? { hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.strasse}, ${s.plz} ${s.ort}`)}` }
      : {}),
    ...(s.telefon || s.email
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer service",
            availableLanguage: "de",
            ...(s.telefon ? { telephone: s.telefon } : {}),
            ...(s.email ? { email: s.email } : {}),
          },
        }
      : {}),
    parentOrganization: { "@type": "Organization", name: "Reform You Pilates Studios", url: basis },
  };
}

/** Die Marke mit beiden Standorten, für die Startseite. */
export function organisationJsonLd(standorte: StandortDaten[]) {
  const basis = basisUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${basis}/#organisation`,
    name: "Reform You Pilates Studios",
    url: basis,
    logo: `${basis}/logo/reformyou-logo-dark.png`,
    email: "info@reform-you.de",
    telephone: "+49 160 2910068",
    department: standorte.map((s) => standortJsonLd(s)),
  };
}
