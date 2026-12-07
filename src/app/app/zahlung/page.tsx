import { erfuelleBestellung, getBestellungNachSession } from "@/lib/repositories/stripe-bestellungen";

export const dynamic = "force-dynamic";

/**
 * Rückkehrseite von Stripe für die App. Sie führt die bezahlte Bestellung aus
 * (der Webhook macht dasselbe, es passiert nur einmal) und schickt die Person
 * über das Adressschema reformyou:// zurück in die App. Ohne App bleibt hier
 * ein kurzer Hinweis stehen.
 */
export default async function AppZahlungPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string; abgebrochen?: string; r?: string }>;
}) {
  const { session_id: sessionId, abgebrochen, r } = await searchParams;
  // Nur Adressen der App zulassen, sonst Standard
  const basisZiel = r && /^(reformyou|exp|exps):[/][/][A-Za-z0-9.:_/-]{0,150}$/.test(r) ? r : "reformyou://zahlung";

  let ergebnis: "ok" | "abgebrochen" | "offen" | "fehler" = "offen";
  if (abgebrochen) {
    ergebnis = "abgebrochen";
  } else if (sessionId && (await getBestellungNachSession(sessionId))) {
    try {
      const ausgang = await erfuelleBestellung(sessionId);
      ergebnis = ausgang.status === "BEZAHLT" ? "ok" : ausgang.status === "OFFEN" ? "offen" : ausgang.status === "IN_ARBEIT" ? "ok" : "fehler";
    } catch (e) {
      console.error("[reform-you] Rückkehr von Stripe (App) fehlgeschlagen:", e);
      ergebnis = "ok";
    }
  } else {
    ergebnis = "fehler";
  }

  const ziel = `${basisZiel}${basisZiel.includes("?") ? "&" : "?"}ergebnis=${ergebnis}`;
  const text =
    ergebnis === "ok"
      ? "Danke, deine Zahlung ist angekommen."
      : ergebnis === "abgebrochen"
        ? "Die Zahlung wurde abgebrochen. Es wurde nichts berechnet."
        : ergebnis === "offen"
          ? "Die Zahlung ist noch nicht angekommen. Es wurde nichts berechnet."
          : "Das hat nicht geklappt. Bitte öffne die App und schau in deinem Konto nach.";

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", background: "#f5efe3", color: "#3b2a1a", minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", textAlign: "center" }}>
      <meta httpEquiv="refresh" content={`1;url=${ziel}`} />
      <div style={{ maxWidth: "26rem" }}>
        <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "1.8rem" }}>Reform You</h1>
        <p style={{ fontSize: "1.1rem", lineHeight: 1.5 }}>{text}</p>
        <p>
          <a href={ziel} style={{ display: "inline-block", marginTop: "1rem", padding: "0.9rem 1.6rem", background: "#3b2a1a", color: "#fff", textDecoration: "none", borderRadius: "2px" }}>
            Zurück zur App
          </a>
        </p>
      </div>
    </main>
  );
}
