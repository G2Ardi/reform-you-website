/**
 * Läuft nach "next build". Next.js trägt für uralte Browser ohne Modul-Unterstützung
 * ein zusätzliches Skript (nomodule-Polyfill) in den Kopf jeder Seite ein. Alle
 * heutigen Browser ignorieren es, Prüfwerkzeuge zählen es aber als blockierendes
 * Skript. Dieses Skript leert die Liste in allen Build-Manifesten, die Seiten
 * laden dann nur noch die modernen Skripte.
 */
import fs from "node:fs";
import path from "node:path";

const wurzel = path.resolve(".next");
let geaendert = 0;

function lauf(ordner) {
  for (const eintrag of fs.readdirSync(ordner, { withFileTypes: true })) {
    if (eintrag.name === "dev" || eintrag.name === "cache" || eintrag.name === "node_modules") continue;
    const pfad = path.join(ordner, eintrag.name);
    if (eintrag.isDirectory()) lauf(pfad);
    else if (eintrag.name === "build-manifest.json" || eintrag.name === "fallback-build-manifest.json") {
      try {
        const m = JSON.parse(fs.readFileSync(pfad, "utf8"));
        if (Array.isArray(m.polyfillFiles) && m.polyfillFiles.length > 0) {
          m.polyfillFiles = [];
          fs.writeFileSync(pfad, JSON.stringify(m));
          geaendert++;
        }
      } catch {
        // Datei ist kein gültiges JSON, überspringen
      }
    }
  }
}

if (fs.existsSync(wurzel)) lauf(wurzel);
console.log(`Polyfill-Liste in ${geaendert} Build-Manifesten geleert.`);
