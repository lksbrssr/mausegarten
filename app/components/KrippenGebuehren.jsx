"use client";

import { useState } from "react";

// Offizielle Besuchsgebühren für Krippenplätze der Stadt München.
// Quelle: stadt.muenchen.de – Gebührenübersicht. Staffelung nach
// Haushalts-Jahreseinkommen und täglicher Buchungszeit.
const times = [
  "bis 4 Std.",
  "bis 5 Std.",
  "bis 6 Std.",
  "bis 7 Std.",
  "bis 8 Std.",
  "bis 9 Std.",
  "über 9 Std.",
];

// Zwei Gültigkeitszeiträume:
// - "current": aktuelle EKI-Plus-Staffel, gültig bis 31.08.2027.
// - "y2027": neue Staffel der Stadt München ab 01.09.2027 (Kita-Jahr 2027/28),
//   maßgeblich auch für Eltern-Kind-Initiativen im EKI-Plus-Modell. Neu ist
//   die 0-€-Stufe für Einkommen bis 50.000 €.
//   Quelle: stadt.muenchen.de/infos/kita-gebuehren-muenchen.html
const schemes = {
  current: {
    label: "Aktuell",
    sub: "bis 31.08.2027",
    incomes: [
      { label: "bis 60.000 €", fees: [100, 100, 100, 100, 100, 100, 100] },
      { label: "bis 70.000 €", fees: [115, 130, 145, 160, 175, 190, 205] },
      { label: "bis 80.000 €", fees: [130, 147, 164, 181, 198, 215, 232] },
      { label: "über 80.000 €", fees: [145, 162, 179, 196, 213, 230, 250] },
    ],
  },
  y2027: {
    label: "Ab 1.9.2027",
    sub: "Kita-Jahr 2027/28",
    incomes: [
      { label: "bis 50.000 €", fees: [0, 0, 0, 0, 0, 0, 0] },
      { label: "bis 60.000 €", fees: [72, 89, 105, 123, 136, 146, 153] },
      { label: "bis 70.000 €", fees: [104, 127, 152, 178, 199, 214, 226] },
      { label: "bis 80.000 €", fees: [128, 160, 194, 225, 254, 272, 287] },
      { label: "über 80.000 €", fees: [147, 183, 220, 257, 290, 311, 330] },
    ],
  },
};

const OFFERED_MAX = 3; // Mausegarten bietet max. "bis 7 Std." an

// Geschwisterermäßigung nach EKI-Plus-Fördermodell (Mausegarten e.V.):
// 1. Kind: reguläres Entgelt · 2. Kind: eine Einkommensstufe niedriger ·
// ab 3. Kind: 0 €. Quelle: Richtlinie EKI-Plus, Zentrale Gebührenstelle München.
const siblings = ["1. Kind", "2. Kind", "ab 3. Kind"];

export default function KrippenGebuehren() {
  const [scheme, setScheme] = useState("current");
  const [t, setT] = useState(3); // Standard: bis 7 Std.
  const [incLabel, setIncLabel] = useState("über 80.000 €"); // nach Label, da je Zeitraum verschieden
  const [sib, setSib] = useState(0); // 0 = 1. Kind, 1 = 2. Kind, 2 = ab 3. Kind

  const incomes = schemes[scheme].incomes;
  // Ausgewählte Einkommensstufe anhand des Labels finden (Stufen variieren je Zeitraum)
  const inc = Math.max(
    incomes.findIndex((o) => o.label === incLabel),
    0
  );

  const baseFee = incomes[inc].fees[t];
  // 2. Kind: eine Einkommensstufe niedriger (am unteren Ende begrenzt)
  const secondFee = incomes[Math.max(inc - 1, 0)].fees[t];
  const fee = sib === 2 ? 0 : sib === 1 ? secondFee : baseFee;
  const discounted = fee !== baseFee;

  const pct = (t / (times.length - 1)) * 100;
  const offeredPct = (OFFERED_MAX / (times.length - 1)) * 100;
  const trackBg = `linear-gradient(to right, var(--teal) 0%, var(--teal) ${pct}%, var(--cream-deep) ${pct}%, var(--cream-deep) ${offeredPct}%, #ded7c7 ${offeredPct}%, #ded7c7 100%)`;

  return (
    <div className="fee-slider">
      <div className="mono" style={{ marginBottom: 8 }}>Gültig ab</div>
      <div className="seg">
        {Object.entries(schemes).map(([id, s]) => (
          <button
            key={id}
            type="button"
            className={id === scheme ? "active" : ""}
            onClick={() => setScheme(id)}
          >
            {s.label}
            <span className="seg-sub">{s.sub}</span>
          </button>
        ))}
      </div>
      <p className="fee-scheme-hint">
        {scheme === "current" ? (
          <>
            Ihr bewerbt Euch fürs <strong>Kita-Jahr 2027/28</strong>? Dann gelten
            für Euch die neuen Gebühren – wechselt oben auf{" "}
            <strong>„Ab 1.9.2027“</strong>.
          </>
        ) : (
          <>
            Neue Staffelung der Stadt München ab <strong>1. September 2027</strong>{" "}
            – maßgeblich auch für Eltern-Kind-Initiativen im EKI-Plus-Modell. Neu:
            Einkommen bis 50.000 € zahlen <strong>0 €</strong> Besuchsgebühr.
          </>
        )}
      </p>

      <div className="mono" style={{ marginTop: 18, marginBottom: 8 }}>Haushaltseinkommen pro Jahr</div>
      <div className="seg">
        {incomes.map((o) => (
          <button
            key={o.label}
            type="button"
            className={o.label === incLabel ? "active" : ""}
            onClick={() => setIncLabel(o.label)}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div className="mono" style={{ marginTop: 18, marginBottom: 8 }}>Geschwisterermäßigung</div>
      <div className="seg">
        {siblings.map((label, idx) => (
          <button
            key={label}
            type="button"
            className={idx === sib ? "active" : ""}
            onClick={() => setSib(idx)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="fee-slider-head" style={{ marginTop: 22 }}>
        <div>
          <div className="mono">Buchungszeit pro Tag</div>
          <div className="fee-slider-time">{times[t]}</div>
        </div>
        <div className="fee-slider-amount">
          <span className="fee-slider-big">{fee} €</span>
          {discounted && (
            <span className="fee-slider-strike">
              statt <s>{baseFee} €</s>
            </span>
          )}
          <span className="mono">Beitrag pro Monat</span>
        </div>
      </div>

      <input
        className="fee-range"
        type="range"
        min={0}
        max={times.length - 1}
        step={1}
        value={t}
        onChange={(e) => setT(Math.min(Number(e.target.value), OFFERED_MAX))}
        aria-label="Buchungszeit wählen"
        style={{ background: trackBg }}
      />
      <div className="fee-slider-scale">
        <span>bis 4 Std.</span>
        <span className="muted">über 7 Std.: nicht buchbar</span>
      </div>

      <p className="fee-slider-note">
        Die Besuchsgebühr ist von der Stadt München festgelegt und richtet sich
        nach <strong>Haushaltseinkommen und Buchungszeit</strong>. Hinzu kommen
        monatlich <strong>95 € Essensgeld</strong> und{" "}
        <strong>10 € Vereinsbeitrag</strong>. Für Familien mit mehreren Kindern
        gilt die <strong>Geschwisterermäßigung</strong> (auf Antrag): Für das
        2. Kind sinkt der Beitrag um eine Einkommensstufe, ab dem 3. Kind entfällt
        die Besuchsgebühr (0 €). Mit München-Pass oder bei Bezug von
        Sozialleistungen kann sich der Beitrag weiter reduzieren. Beim Mausegarten
        sind Buchungszeiten von{" "}
        <strong>4–7 Std. pro Tag</strong> möglich – längere Zeiten (ausgegraut)
        bieten wir nicht an.
      </p>

      <p className="fee-disclaimer">
        ℹ️ Diese Angaben sind eine <strong>Orientierungshilfe ohne Gewähr</strong>.
        Die tatsächliche Einstufung und Bedürftigkeitsprüfung nimmt die Stadt
        München vor – maßgeblich sind deren Bescheide.{" "}
        {scheme === "current" ? (
          <>
            Die gezeigte Staffelung gilt <strong>bis 31. August 2027</strong>; zum{" "}
            <strong>1. September 2027</strong> hebt die Stadt die Gebühren an
            (oben umschaltbar).
          </>
        ) : (
          <>
            Die Staffelung ab <strong>1. September 2027</strong> ist beschlossen,
            die genaue EKI-Plus-Umsetzung kann noch angepasst werden.
          </>
        )}
      </p>
    </div>
  );
}
