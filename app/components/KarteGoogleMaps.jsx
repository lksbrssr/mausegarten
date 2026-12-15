"use client";

import { useState } from "react";

// Klick-zum-Laden-Karte (Consent): Google Maps wird erst nach aktivem Klick
// geladen, damit beim bloßen Seitenaufruf keine Daten an Google übertragen
// werden. Siehe Datenschutzerklärung, Abschnitt 3.
const SRC =
  "https://maps.google.com/maps?q=Albanistra%C3%9Fe%2012%2C%2081541%20M%C3%BCnchen&z=16&output=embed";

export default function KarteGoogleMaps() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="map-embed">
      {loaded ? (
        <iframe
          title="Karte: Mausegarten e.V., Albanistraße 12, 81541 München"
          src={SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="map-consent">
          <strong>Karte von Google&nbsp;Maps</strong>
          <span className="map-consent-note">
            Wird erst nach Eurer Zustimmung geladen. Dabei werden Daten – u.&nbsp;a.
            Eure IP-Adresse – an Google übertragen. Details in der{" "}
            <a href="/datenschutz">Datenschutzerklärung</a>.
          </span>
          <button type="button" className="btn dark" onClick={() => setLoaded(true)}>
            Karte laden →
          </button>
        </div>
      )}
    </div>
  );
}
