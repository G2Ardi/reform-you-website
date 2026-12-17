/**
 * Rechtstexte von Janina Conrady (Stand Dezember 2026): AGB, Impressum,
 * Datenschutzerklärung. Die Texte stammen von ihr. An Stellen, an denen sie
 * dem tatsächlichen Verhalten des Buchungssystems widersprachen (Storno,
 * Credits, Gutscheine, Zahlung, Mindestalter, Wix), sind sie angepasst.
 * Welche Stellen das sind, steht in der Stand-Notiz im Vault.
 *
 * Ein Block ist ein Absatz (string) oder eine Aufzählung (string[]).
 */

export type Block = string | string[];
export interface Abschnitt {
  titel: string;
  bloecke: Block[];
}

export const STAND = "Dezember 2026";

/** Anbieterdaten an einer einzigen Stelle, falls sich die Rechtsform klärt. */
export const anbieter = {
  name: "Reform You Pilates Studios",
  inhaberin: "Janina Conrady",
  rechtsform: "Einzelunternehmen",
  wassenberg: { name: "Reform You Pilates Studio Wassenberg", strasse: "Lambertusstraße 85", plz: "41849", ort: "Wassenberg" },
  wegberg: { name: "Reform You Pilates Studio Wegberg", strasse: "Hauptstraße 46", plz: "41844", ort: "Wegberg" },
  telefon: "+49 160 2910068",
  email: "info@reform-you.de",
  website: "www.reform-you.de",
} as const;

export const agb: Abschnitt[] = [
  {
    titel: "1. Anbieter",
    bloecke: [
      [
        `${anbieter.name}, Inhaberin: ${anbieter.inhaberin}`,
        `Adresse: ${anbieter.wassenberg.strasse}, ${anbieter.wassenberg.plz} ${anbieter.wassenberg.ort}`,
        `Weiterer Standort: ${anbieter.wegberg.strasse}, ${anbieter.wegberg.plz} ${anbieter.wegberg.ort}`,
        `E-Mail: ${anbieter.email}`,
        `Telefon: ${anbieter.telefon}`,
      ],
    ],
  },
  {
    titel: "2. Leistungsangebot",
    bloecke: [
      "Das Studio bietet folgende Leistungen an:",
      [
        "Reformer Pilates Kurse (Reformer Basics, Reformer Flow, Reformer Cardio mit Jumpboard, Reformer Deep Stretch)",
        "Pilates x Mommy & Mini mit Baby oder Kleinkind",
      ],
      "Die Leistungen werden in Form von Einzelkursen erbracht. Weitere Angebote (z. B. Workshops oder Events) können ergänzend angeboten werden. Kurszeiten und Kursinhalte ergeben sich aus dem Kursplan auf der Website und in der App.",
    ],
  },
  {
    titel: "3. Buchung und Zahlung",
    bloecke: [
      "Die Buchung erfolgt online über die Website oder die App. Voraussetzung ist ein Kundenkonto. Mit der Buchung kommt ein verbindlicher Vertrag zustande.",
      "Zahlungsbedingungen:",
      [
        "Eine Einzelstunde wird bei der Buchung online bezahlt. Möglich sind die im Bezahlschritt angebotenen Zahlungsarten, die über den Zahlungsdienstleister Stripe abgewickelt werden.",
        "Alternativ wird die Buchung mit einem Credit bezahlt (siehe Punkt 4) oder mit einem Gutschein bzw. Willkommenscode (siehe Punkt 6).",
        "Alle Preise sind Endpreise einschließlich der gesetzlichen Umsatzsteuer.",
        "Ohne Zahlung bzw. ohne Credit besteht kein Anspruch auf Teilnahme.",
        "Gebucht werden kann bis 15 Minuten vor Kursbeginn.",
      ],
    ],
  },
  {
    titel: "4. Credits",
    bloecke: [
      [
        "Credits gibt es als Paket mit 5 Credits (3 Monate gültig) und mit 10 Credits (6 Monate gültig). Die Gültigkeit beginnt mit dem Kauf. Es handelt sich nicht um ein Abonnement, es gibt keine automatische Verlängerung.",
        "Eine Buchung kostet 1 Credit. Credits gelten an beiden Standorten und für die Reformer Kurse. Pilates x Mommy & Mini ist nur als Einzelstunde buchbar.",
        "Credits sind nicht übertragbar und verfallen mit Ablauf der Gültigkeit. Ein Pausieren ist nicht vorgesehen. Eine Auszahlung oder Barerstattung ist ausgeschlossen.",
        "Wird eine bezahlte Einzelstunde rechtzeitig storniert, schreibt das Studio 1 Credit als Guthaben gut. Dieses Guthaben ist 6 Monate gültig.",
      ],
    ],
  },
  {
    titel: "5. Stornierung und Umbuchung",
    bloecke: [
      "5.1 Stornierung durch den Kunden",
      [
        "Eine Stornierung ist bis spätestens 24 Stunden vor Kursbeginn kostenfrei möglich.",
        "In diesem Fall wird der Credit zurückgebucht. Bei einer bezahlten Einzelstunde wird 1 Credit als Guthaben gutgeschrieben. Eine Auszahlung ist nicht möglich.",
      ],
      "5.2 Spätere Stornierung",
      [
        "Eine Stornierung weniger als 24 Stunden vor Kursbeginn ist weiterhin möglich, es erfolgt jedoch keine Gutschrift. So wird der Platz für die Warteliste frei.",
      ],
      "5.3 Nichterscheinen (No-Show)",
      [
        "Bei Nichterscheinen ohne vorherige Stornierung besteht kein Anspruch auf Rückerstattung, Credit oder Gutschrift.",
        "Der Kurs gilt als vollständig in Anspruch genommen.",
      ],
      "5.4 Umbuchung",
      [
        "Eine Umbuchung auf einen anderen freien Termin ist bis 24 Stunden vor Kursbeginn kostenfrei möglich. Danach gilt Punkt 5.2, der neue Kurs kostet erneut 1 Credit.",
      ],
      "5.5 Warteliste",
      [
        "Ist ein Kurs voll, kann sich der Kunde kostenlos auf die Warteliste setzen. Es wird nichts abgebucht.",
        "Wird ein Platz frei, werden alle Wartenden per E-Mail informiert. Den Platz erhält, wer zuerst bucht. Ein Anspruch auf einen Platz besteht nicht.",
      ],
    ],
  },
  {
    titel: "6. Gutscheine und Willkommenscode",
    bloecke: [
      [
        "Wertgutscheine sind 3 Jahre ab Kauf gültig und an beiden Standorten für Einzelstunden und Credits einlösbar. Ein nicht verbrauchter Restbetrag bleibt auf dem Gutscheincode.",
        "Eine Barauszahlung ist ausgeschlossen. Ein Weiterverkauf von Gutscheinen ist nicht gestattet.",
        "Neue Kundinnen und Kunden können einen Willkommenscode für eine kostenlose Reformer Einzelstunde erhalten. Er gilt einmal pro Person und ist befristet gültig. Er hat keinen Barwert und kann nicht für Credits verwendet werden. Wird die damit gebuchte Stunde rechtzeitig storniert, wird der Code wieder gültig.",
      ],
    ],
  },
  {
    titel: "7. Widerrufsrecht",
    bloecke: [
      [
        "Für Einzelstunden, die an einem bestimmten Termin stattfinden, besteht kein Widerrufsrecht (§ 312g Abs. 2 Nr. 9 BGB). Es gelten die Regeln zur Stornierung in Punkt 5.",
        "Für den Kauf von Credits und Gutscheinen besteht ein Widerrufsrecht von 14 Tagen ab Kauf, solange nichts davon eingelöst wurde. Der Widerruf ist per E-Mail an info@reform-you.de zu erklären.",
      ],
    ],
  },
  {
    titel: "8. Teilnahmevoraussetzungen und Gesundheit",
    bloecke: [
      [
        "Die Teilnahme erfolgt auf eigene Verantwortung.",
        "Der Kunde bestätigt, gesundheitlich in der Lage zu sein, an den Kursen teilzunehmen.",
        "Bestehende gesundheitliche Einschränkungen sind vor Kursbeginn mitzuteilen.",
      ],
      "Für Schwangere gilt:",
      [
        "Die Teilnahme ist möglich, erfolgt jedoch ausschließlich auf eigene Verantwortung.",
        "Eine vorherige Information an das Studio ist verpflichtend.",
      ],
    ],
  },
  {
    titel: "9. Haftung",
    bloecke: [
      [
        "Die Haftung für einfache Fahrlässigkeit ist ausgeschlossen, soweit keine wesentlichen Vertragspflichten betroffen sind.",
        "Für Verletzungen, Schäden oder gesundheitliche Beeinträchtigungen wird keine Haftung übernommen, sofern diese nicht auf grober Fahrlässigkeit oder Vorsatz beruhen.",
        "Die Nutzung der Geräte erfolgt auf eigene Gefahr.",
        "Die Haftung für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit sowie nach dem Produkthaftungsgesetz bleibt unberührt.",
      ],
    ],
  },
  {
    titel: "10. Verspätung und Nichterscheinen",
    bloecke: [
      [
        "Bei verspätetem Erscheinen besteht kein Anspruch auf Teilnahme.",
        "Der gebuchte Platz kann anderweitig vergeben werden.",
        "Der Anspruch auf den Kurs verfällt.",
      ],
    ],
  },
  {
    titel: "11. Studio-Regeln",
    bloecke: [
      [
        "Im Reformer-Bereich gilt Sockenpflicht (Stoppersocken).",
        "Mindestalter für die Teilnahme: 18 Jahre.",
        "Den Anweisungen des Personals ist Folge zu leisten.",
        "Bei Verstößen kann ein Ausschluss vom Kurs erfolgen.",
      ],
    ],
  },
  {
    titel: "12. Hausrecht",
    bloecke: [
      "Das Studio behält sich das Recht vor, Teilnehmer bei unangemessenem Verhalten, Störung des Kursablaufs oder Missachtung von Anweisungen vom Kurs auszuschließen. Eine Rückerstattung erfolgt in diesem Fall nicht.",
    ],
  },
  {
    titel: "13. Foto- und Videoaufnahmen",
    bloecke: [
      "Im Studio können Foto- und Videoaufnahmen zu Marketingzwecken (z. B. Social Media) erstellt werden. Erkennbare Aufnahmen von Teilnehmenden werden nur nach vorheriger Einwilligung veröffentlicht. Ein Widerspruch ist jederzeit, auch vor Ort, möglich. Weitere Informationen stehen in der Datenschutzerklärung.",
    ],
  },
  {
    titel: "14. Änderungen des Angebots",
    bloecke: [
      "Das Studio behält sich vor:",
      ["Kurszeiten zu ändern", "Kurse abzusagen (z. B. bei Krankheit des Trainers)"],
      "In diesem Fall wird ein Ersatztermin angeboten oder der Credit bzw. der bezahlte Betrag als Guthaben gutgeschrieben.",
    ],
  },
  {
    titel: "15. Schlussbestimmungen",
    bloecke: [
      [
        "Es gilt das Recht der Bundesrepublik Deutschland.",
        "Sollten einzelne Bestimmungen unwirksam sein, bleibt die Wirksamkeit der übrigen unberührt.",
        "Wir sind weder verpflichtet noch bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
      ],
    ],
  },
];

export const datenschutz: Abschnitt[] = [
  {
    titel: "1. Verantwortliche",
    bloecke: [
      "Verantwortlich für die Verarbeitung personenbezogener Daten im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:",
      [
        `${anbieter.name}`,
        `Inhaberin: ${anbieter.inhaberin}`,
        `${anbieter.wassenberg.strasse}, ${anbieter.wassenberg.plz} ${anbieter.wassenberg.ort}`,
        `Weiterer Studiostandort: ${anbieter.wegberg.strasse}, ${anbieter.wegberg.plz} ${anbieter.wegberg.ort}`,
        `E-Mail: ${anbieter.email}`,
        `Telefon: ${anbieter.telefon}`,
        `Website: ${anbieter.website}`,
      ],
    ],
  },
  {
    titel: "2. Allgemeine Hinweise zum Datenschutz",
    bloecke: [
      "Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Wir verarbeiten Ihre Daten unter Beachtung der geltenden datenschutzrechtlichen Bestimmungen.",
      "Diese Datenschutzerklärung gilt für unsere Website, unser Buchungssystem, unsere App sowie die Teilnahme an Kursen, Workshops und Veranstaltungen unserer Studios.",
    ],
  },
  {
    titel: "3. Erhebung personenbezogener Daten",
    bloecke: [
      "Im Rahmen der Registrierung, Kursbuchung und Teilnahme können insbesondere folgende personenbezogene Daten verarbeitet werden:",
      [
        "Vor- und Nachname",
        "E-Mail-Adresse",
        "Telefonnummer",
        "Rechnungsanschrift",
        "Passwort (nur verschlüsselt gespeichert)",
        "Kunden- und Buchungsdaten",
        "Kursteilnahmen und Stornierungen",
        "Wartelisteninformationen",
        "Credits, Gutscheine und Kundenguthaben",
        "Zahlungs- und Rechnungsinformationen",
        "Kommunikation mit unserem Studio",
      ],
      "Die Verarbeitung erfolgt zur Organisation und Durchführung unserer Angebote, zur Kundenverwaltung sowie zur Erfüllung vertraglicher und gesetzlicher Verpflichtungen.",
      "Rechtsgrundlagen sind insbesondere Art. 6 Abs. 1 lit. b und c DSGVO.",
      "Die Telefonnummer verwenden wir außerdem, um sicherzustellen, dass der Willkommenscode nur einmal pro Person vergeben wird (berechtigtes Interesse, Art. 6 Abs. 1 lit. f DSGVO).",
    ],
  },
  {
    titel: "4. Website, Buchungssystem und App",
    bloecke: [
      "Unsere Website, unser Buchungssystem und unsere App werden von uns betrieben. Die Daten werden auf Servern eines von uns beauftragten Dienstleisters (DELTATEC COMPUTER IT Lösungen GmbH, Jülich) in einem Rechenzentrum in Eygelshoven in den Niederlanden und damit innerhalb der EU gespeichert. Mit dem Dienstleister besteht ein Auftragsverarbeitungsvertrag nach Art. 28 DSGVO.",
      "Beim Besuch unserer Website und bei der Nutzung der App werden technische Daten wie IP-Adresse, Gerätetyp und Zugriffszeit verarbeitet. Das ist für Betrieb und Sicherheit erforderlich (Art. 6 Abs. 1 lit. b und f DSGVO).",
      "Die App speichert Ihre Anmeldung verschlüsselt auf Ihrem Gerät. Sie enthält keine Werbe- oder Analyse-Dienste und greift nicht auf Ihren Standort zu.",
      "Ihr Konto können Sie jederzeit in der App unter Konto, Konto löschen, oder per E-Mail an info@reform-you.de löschen lassen.",
      "E-Mails (z. B. Buchungsbestätigungen) versenden wir über einen E-Mail-Dienstleister.",
    ],
  },
  {
    titel: "5. Zahlungsabwicklung",
    bloecke: [
      "Die Bezahlung von Kursen, Credits und Gutscheinen erfolgt über den Zahlungsdienstleister Stripe Payments Europe, Ltd., Irland. Je nach Auswahl stehen Kartenzahlung, SEPA-Lastschrift, PayPal, Apple Pay und Google Pay zur Verfügung.",
      "Zur Zahlungsabwicklung werden die hierfür erforderlichen Daten (z. B. Name, E-Mail-Adresse, Zahlungsdaten, Betrag) an Stripe übermittelt. Ihre Karten- oder Kontodaten erhalten wir nicht.",
      "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Die Speicherung steuerlich relevanter Informationen erfolgt zusätzlich gemäß Art. 6 Abs. 1 lit. c DSGVO.",
      "Informationen zum Datenschutz bei Stripe finden Sie unter https://stripe.com/de/privacy. Eine Datenverarbeitung außerhalb des Europäischen Wirtschaftsraums ist möglich. Hierfür werden, soweit erforderlich, Angemessenheitsbeschlüsse oder EU-Standardvertragsklauseln eingesetzt.",
    ],
  },
  {
    titel: "6. Gesundheitsbezogene Angaben",
    bloecke: [
      "Im Rahmen unserer Pilates-Kurse kann es sinnvoll sein, uns über gesundheitliche Einschränkungen, Verletzungen, Schwangerschaften oder andere trainingsrelevante Besonderheiten zu informieren.",
      "Soweit wir solche Gesundheitsdaten erfassen und verarbeiten, erfolgt dies grundsätzlich auf Grundlage einer gesonderten ausdrücklichen Einwilligung gemäß Art. 9 Abs. 2 lit. a DSGVO in Verbindung mit Art. 6 Abs. 1 lit. a DSGVO.",
      "Die Angaben dienen ausschließlich der sicheren und angemessenen Gestaltung des Trainings und werden nur den hierfür erforderlichen Personen zugänglich gemacht.",
      "Eine erteilte Einwilligung kann jederzeit mit Wirkung für die Zukunft widerrufen werden.",
    ],
  },
  {
    titel: "7. Kommunikation mit Teilnehmern",
    bloecke: [
      "Wir verwenden Ihre Kontaktdaten insbesondere für:",
      [
        "Buchungsbestätigungen und Kurserinnerungen,",
        "Informationen zu Kursänderungen und Ausfällen,",
        "Benachrichtigungen über frei gewordene Kursplätze,",
        "die Bearbeitung von Anfragen,",
        "Informationen zu bestehenden Buchungen und Guthaben.",
      ],
      "Die Verarbeitung erfolgt gemäß Art. 6 Abs. 1 lit. b DSGVO beziehungsweise bei allgemeinen Anfragen aufgrund unseres berechtigten Interesses an der Kundenkommunikation gemäß Art. 6 Abs. 1 lit. f DSGVO.",
    ],
  },
  {
    titel: "8. Newsletter und werbliche Informationen",
    bloecke: [
      "Der Versand von Newslettern oder werblichen Nachrichten erfolgt grundsätzlich auf Grundlage einer gesonderten Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO.",
      "Eine erteilte Einwilligung kann jederzeit widerrufen werden.",
      "Die Teilnahme an unseren Kursen ist nicht von der Zustimmung zum Erhalt werblicher Nachrichten abhängig.",
    ],
  },
  {
    titel: "9. Foto- und Videoaufnahmen",
    bloecke: [
      "Bei Kursen, Workshops oder Veranstaltungen können Foto- und Videoaufnahmen geplant sein.",
      "Die Veröffentlichung erkennbarer Aufnahmen unserer Teilnehmer zu Werbezwecken, insbesondere auf Instagram oder unserer Website, erfolgt grundsätzlich nur nach vorheriger gesonderter Einwilligung.",
      "Die Einwilligung ist freiwillig und kann jederzeit mit Wirkung für die Zukunft widerrufen werden.",
    ],
  },
  {
    titel: "10. Weitergabe personenbezogener Daten",
    bloecke: [
      "Personenbezogene Daten werden nur weitergegeben, soweit dies erforderlich oder gesetzlich zulässig ist.",
      "Empfänger können insbesondere sein:",
      [
        "berechtigte Mitarbeiter und Trainer unserer Studios,",
        "Anbieter unseres Hosting-, Buchungs- und Verwaltungssystems,",
        "Zahlungsdienstleister,",
        "Steuerberater und Buchhaltungsdienstleister,",
        "zuständige Behörden bei gesetzlicher Verpflichtung.",
      ],
      "Unsere Trainer erhalten ausschließlich Zugang zu den Informationen, die sie für die Durchführung ihrer Kurse benötigen.",
    ],
  },
  {
    titel: "11. Cookies und vergleichbare Technologien",
    bloecke: [
      "Unsere Website und unser Buchungssystem verwenden technisch notwendige Cookies, zum Beispiel für Ihre Anmeldung. Diese dienen der Bereitstellung der ausdrücklich gewünschten Funktionen gemäß § 25 Abs. 2 TDDDG.",
      "Nicht notwendige Technologien, insbesondere für Analyse- und Marketingzwecke, werden erst nach entsprechender Einwilligung gemäß § 25 Abs. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO eingesetzt. Derzeit setzen wir solche Technologien nicht ein. Die auf unserer Website verwendeten Schriftarten werden von unserem eigenen Server ausgeliefert, es erfolgt dabei keine Verbindung zu Google.",
    ],
  },
  {
    titel: "12. Speicherdauer",
    bloecke: [
      "Personenbezogene Daten werden nur so lange gespeichert, wie dies für den jeweiligen Verarbeitungszweck erforderlich ist oder gesetzliche Aufbewahrungspflichten bestehen.",
      "Steuerlich und geschäftlich relevante Unterlagen werden je nach Dokumentenart entsprechend den gesetzlichen Aufbewahrungsfristen von sechs, acht oder zehn Jahren gespeichert.",
      "Gesundheitsbezogene Angaben werden gelöscht, sobald sie für den vereinbarten Zweck nicht mehr erforderlich sind oder eine Einwilligung widerrufen wurde, sofern keine andere gesetzliche Grundlage für die Speicherung besteht.",
    ],
  },
  {
    titel: "13. Datensicherheit",
    bloecke: [
      "Wir treffen angemessene technische und organisatorische Maßnahmen, um personenbezogene Daten vor unberechtigtem Zugriff, Verlust und Missbrauch zu schützen. Die Übertragung erfolgt verschlüsselt (HTTPS).",
      "Der Zugriff auf Teilnehmerdaten wird auf berechtigte Personen beschränkt.",
    ],
  },
  {
    titel: "14. Rechte der betroffenen Personen",
    bloecke: [
      "Sie haben unter den gesetzlichen Voraussetzungen folgende Rechte:",
      [
        "Auskunft über Ihre personenbezogenen Daten",
        "Berichtigung unrichtiger Daten",
        "Löschung Ihrer Daten",
        "Einschränkung der Verarbeitung",
        "Datenübertragbarkeit",
        "Widerspruch gegen bestimmte Datenverarbeitungen",
        "Widerruf erteilter Einwilligungen",
        "Beschwerde bei einer Datenschutzaufsichtsbehörde",
      ],
      "Zur Ausübung Ihrer Rechte können Sie sich jederzeit an info@reform-you.de wenden.",
      "Die für Nordrhein-Westfalen zuständige Datenschutzaufsichtsbehörde ist: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), www.ldi.nrw.de",
    ],
  },
  {
    titel: "15. Bereitstellung personenbezogener Daten",
    bloecke: [
      "Die für eine Kursbuchung und Vertragsabwicklung erforderlichen Daten müssen bereitgestellt werden, damit wir die gebuchte Leistung erbringen können.",
      "Darüber hinausgehende freiwillige Angaben und Einwilligungen sind grundsätzlich keine Voraussetzung für eine Buchung.",
    ],
  },
];

/** Seite "Konto löschen": Google und Apple verlangen eine öffentliche Adresse, auf der man die Löschung auch ohne App beantragen kann. */
export const kontoLoeschen: Abschnitt[] = [
  {
    titel: "1. In der App löschen",
    bloecke: [
      "Öffne die Reform You App, gehe auf Konto und tippe auf Konto löschen. Gib zur Bestätigung dein Passwort ein. Dein Konto wird sofort gelöscht.",
    ],
  },
  {
    titel: "2. Per E-Mail löschen lassen",
    bloecke: [
      "Schreibe uns von der E-Mail-Adresse, mit der du dich registriert hast, an info@reform-you.de und bitte um die Löschung deines Kontos. Wir löschen es und bestätigen dir die Löschung, spätestens innerhalb eines Monats.",
      "Du erreichst uns auch telefonisch unter +49 160 2910068.",
    ],
  },
  {
    titel: "3. Was gelöscht wird",
    bloecke: [
      [
        "dein Konto mit Name, E-Mail-Adresse, Adresse und Passwort",
        "deine Buchungen, Wartelisteneinträge und Anmeldungen zu Kursen",
        "deine Credits und dein Guthaben (sie verfallen ohne Erstattung)",
      ],
      "Kommende Buchungen werden vorher storniert, damit Plätze für andere frei werden.",
    ],
  },
  {
    titel: "4. Was wir aufbewahren müssen",
    bloecke: [
      [
        "Zahlungsbelege, soweit das Steuerrecht es verlangt (sechs bis zehn Jahre)",
        "die Handynummer ohne weitere Angaben, damit der Willkommenscode nicht mehrfach vergeben wird (berechtigtes Interesse)",
      ],
      "Alle übrigen Daten sind danach gelöscht. Weitere Informationen stehen in der Datenschutzerklärung.",
    ],
  },
];
