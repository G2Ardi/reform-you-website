import type { Metadata } from "next";
import { metaFuer } from "@/lib/seo";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { getStandortBySlug } from "@/lib/repositories/standorte";
import { anbieter } from "@/lib/content/rechtstexte";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ standort: string }> }): Promise<Metadata> {
  const { standort } = await params;
  return metaFuer(standort, "impressum");
}

export default async function ImpressumPage({ params }: { params: Promise<{ standort: string }> }) {
  const { standort: slug } = await params;
  const standort = await getStandortBySlug(slug);
  if (!standort) notFound();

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
                  <h1 className="t-1">impressum</h1>
                </div>
                <p className="lede">Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG).</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="band band-tight band-sunk">
          <div className="shell">
            <Reveal>
              <dl className="facts">
                <div>
                  <dt>Anbieter</dt>
                  <dd>
                    {anbieter.name}
                    <br />
                    Inhaberin: {anbieter.inhaberin}
                    <br />
                    Rechtsform: {anbieter.rechtsform}
                  </dd>
                </div>
                <div>
                  <dt>Standort Wassenberg</dt>
                  <dd>
                    {anbieter.wassenberg.name}
                    <br />
                    {anbieter.wassenberg.strasse}
                    <br />
                    {anbieter.wassenberg.plz} {anbieter.wassenberg.ort}
                    <br />
                    Deutschland
                  </dd>
                </div>
                <div>
                  <dt>Standort Wegberg</dt>
                  <dd>
                    {anbieter.wegberg.name}
                    <br />
                    {anbieter.wegberg.strasse}
                    <br />
                    {anbieter.wegberg.plz} {anbieter.wegberg.ort}
                    <br />
                    Deutschland
                  </dd>
                </div>
                <div>
                  <dt>Kontakt</dt>
                  <dd>
                    Telefon: <a href={`tel:${anbieter.telefon.replace(/\s+/g, "")}`}>{anbieter.telefon}</a>
                    <br />
                    E-Mail: <a href={`mailto:${anbieter.email}`}>{anbieter.email}</a>
                    <br />
                    Website: {anbieter.website}
                  </dd>
                </div>
                <div>
                  <dt>Verbraucherstreitbeilegung</dt>
                  <dd>
                    Wir sind weder verpflichtet noch bereit, an einem Streitbeilegungsverfahren vor einer
                    Verbraucherschlichtungsstelle teilzunehmen.
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
