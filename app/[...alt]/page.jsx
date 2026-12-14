import { notFound, permanentRedirect } from "next/navigation";

// Leitet die Seitenadressen der alten Strato-Website (z.B. /Anmeldung/,
// /Ueber-uns/) dauerhaft auf die neuen Seiten um, damit alte Links und
// Suchergebnisse weiter funktionieren. Alle anderen unbekannten Adressen
// bekommen die normale 404-Seite.
//
// Bewusst hier statt in next.config.mjs: dort werden Weiterleitungen ohne
// Rücksicht auf Groß-/Kleinschreibung verglichen, sodass /anmeldung auf sich
// selbst umleiten würde.
const OLD_PAGES = {
  "Ueber-uns": "/",
  Konzept: "/konzept",
  "Organisation-Kosten": "/organisation-kosten",
  Anmeldung: "/anmeldung",
  Kontakt: "/kontakt",
  "Stellenangebote-Praktika": "/stellenangebote",
  "Mitglieder-Bereich": "/mitglieder-bereich",
  Impressum: "/impressum",
  Datenschutz: "/datenschutz",
};

export default async function AlteAdresse({ params }) {
  const { alt } = await params;
  // Manche Programme fragen fest /favicon.ico ab; das Icon liegt unter /icon.
  if (alt.length === 1 && alt[0] === "favicon.ico") permanentRedirect("/icon");
  const target = OLD_PAGES[decodeURIComponent(alt[0])];
  if (target) permanentRedirect(target);
  notFound();
}
