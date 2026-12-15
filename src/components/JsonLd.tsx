/** Strukturierte Daten (schema.org) als JSON-LD für Suchmaschinen. */
export default function JsonLd({ daten }: { daten: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Inhalt stammt aus eigenen Daten, "<" wird zur Sicherheit maskiert.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(daten).replace(/</g, "\\u003c") }}
    />
  );
}
