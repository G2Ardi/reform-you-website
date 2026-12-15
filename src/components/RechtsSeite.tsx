import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import type { Abschnitt } from "@/lib/content/rechtstexte";
import { STAND } from "@/lib/content/rechtstexte";

/** Gemeinsame Darstellung für AGB und Datenschutzerklärung. */
export default function RechtsSeite({
  standort,
  titel,
  einleitung,
  abschnitte,
}: {
  standort: { slug: string; name: string };
  titel: string;
  einleitung: string;
  abschnitte: Abschnitt[];
}) {
  return (
    <>
      <Header standort={{ slug: standort.slug, name: standort.name }} solid />
      <main id="inhalt">
        <section className="band band-tight">
          <div className="shell">
            <Reveal>
              <div className="split split-heavy-left">
                <div className="stack-3">
                  <p className="tag">Rechtliches</p>
                  <h1 className="t-1">{titel}</h1>
                </div>
                <p className="lede">{einleitung}</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="band band-tight band-sunk">
          <div className="shell" style={{ maxWidth: "52rem" }}>
            <div className="stack-4">
              {abschnitte.map((a) => (
                <article key={a.titel} className="stack-3">
                  <h2 className="t-3" style={{ textTransform: "none" }}>
                    {a.titel}
                  </h2>
                  {a.bloecke.map((b, i) =>
                    Array.isArray(b) ? (
                      <ul className="list" key={i}>
                        {b.map((z) => (
                          <li key={z}>{z}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={i}>{b}</p>
                    ),
                  )}
                </article>
              ))}
              <p className="small muted">Stand: {STAND}</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
