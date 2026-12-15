import OpeningHours from "../components/OpeningHours";

export const metadata = { title: "Kontakt" };

export default function Kontakt() {
  return (
    <div className="wrap">
      <section className="page-head">
        <div>
          <span className="eyebrow">Hallo sagen</span>
          <h1>Kontakt</h1>
          <p style={{ color: "var(--ink-soft)", maxWidth: "48ch" }}>
            Inmitten der wunderschönen Au, in direkter Nachbarschaft zu den
            Isarauen — und mit dem MVV gut und schnell zu erreichen.
          </p>
        </div>
        <div className="art"><img src="/images/gen/kontakt.jpeg" alt="Papierschnitt: ein Briefumschlag mit Kartennadel" /></div>
      </section>

      <div className="layout">
        <div className="prose">
          <h2>Postadresse</h2>
          <p>
            <strong>Elterninitiative Mausegarten e.V.</strong><br />
            Albanistraße 12<br />
            81541 München – Au
          </p>

          <h2>E-Mail</h2>
          <p>
            <a href="mailto:kontakt@mausegarten.de">kontakt@mausegarten.de</a>
          </p>

          <h2>Lage</h2>
          <p>
            Inmitten der wunderschönen Au, in direkter Nachbarschaft zu den
            Isarauen und mit dem MVV gut und schnell zu erreichen.
          </p>
          <div className="map-embed">
            <iframe
              title="Karte: Mausegarten e.V., Albanistraße 12, 81541 München"
              src="https://maps.google.com/maps?q=Albanistra%C3%9Fe%2012%2C%2081541%20M%C3%BCnchen&z=16&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Albanistra%C3%9Fe%2012%2C%2081541%20M%C3%BCnchen"
              target="_blank"
              rel="noopener noreferrer"
              className="btn ghost"
            >
              In Google Maps öffnen →
            </a>
          </p>
        </div>

        <aside className="sidebar">
          <OpeningHours />
          <div className="panel" style={{ background: "var(--sky)", borderColor: "transparent" }}>
            <h3>Schreibt uns</h3>
            <p className="fine">Wir freuen uns auf Eure Nachricht.</p>
            <a href="mailto:kontakt@mausegarten.de" className="btn dark">E-Mail schreiben →</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
