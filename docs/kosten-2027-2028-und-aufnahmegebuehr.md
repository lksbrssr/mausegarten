# Kosten 2027/28 & Aufnahmegebühr – Recherche

Stand der Recherche: Dez 2026. Quellen: offizielle Dokumente der LH München
(Referat für Bildung und Sport).

## 1. Neue Gebühren ab 1. September 2027

Der Bildungsausschuss hat am **01.12.2026** neue Kita-Gebühren beschlossen
(Hintergrund: BayKiBiG-Änderung zum 01.01.2027, Wegfall des staatlichen
Elternbeitragszuschusses, Haushaltslage). Sie gelten vom **1.9.2027 bis
31.8.2028** und sind **ausdrücklich auch für Eltern-Kind-Initiativen in der
Münchner Kita-Förderung (MKF / EKI-Plus)** maßgeblich – also auch für den
Mausegarten.

**Krippe – neue Staffel ab 1.9.2027** (monatliche Besuchsgebühr, €):

| Jahreseinkommen | 4–5 Std. | 5–6 Std. | 6–7 Std. | max (>9 Std.) |
|---|---|---|---|---|
| bis 50.000 | 0 | 0 | 0 | 0 *(neu: Nullzahlergrenze)* |
| bis 60.000 | 89 | 105 | 123 | 153 |
| bis 70.000 | 127 | 152 | 178 | 226 |
| bis 80.000 | 160 | 194 | 225 | 287 |
| über 80.000 | 183 | 220 | 257 | 330 |

Zum Vergleich die **aktuelle** Staffel (gültig bis 31.8.2027, EKI-Plus Tabelle 3),
die der Rechner auf der Seite abbildet: Untergrenze 100 € (bis 60.000), max für
6–7 Std. = **196 €** (über 80.000). Für den Mausegarten-Buchungsrahmen (4–7 Std.)
steigt der Höchstbetrag also von **196 € → 257 €**; neu ist die 0-€-Stufe für
Einkommen bis 50.000 €.

Quellen:
- Gebührentabelle 2027/28 (PDF): https://stadt.muenchen.de/dam/jcr:5f201b3f-b7d2-41e6-ac96-eb2b8baf392a/kita-gebuehren-2027-2028.pdf
- Übersicht Stadt München: https://stadt.muenchen.de/infos/kita-gebuehren-muenchen.html
- Rathaus Umschau 231/2026: https://ru.muenchen.de/2026/231/Stadt-passt-Kitagebuehren-zum-1-September-2027-an-127305

**Hinweis für die Umsetzung:** Die EKI-Plus-Tabellen werden laut Richtlinie „über
den Verwaltungsweg per Bekanntgabe“ an das neue System angepasst. Sobald die
aktualisierte EKI-Plus-Tabelle 2027/28 vorliegt, kann der Rechner in
`app/components/KrippenGebuehren.jsx` auf die neuen Werte (inkl. 0-€-Stufe)
umgestellt werden.

## 2. Aufnahmegebühr – ist sie unter EKI-Plus zulässig?

**Kurz: Sehr wahrscheinlich nicht, solange der Mausegarten EKI-Plus anwendet.**

Die *Richtlinie EKI-Plus* (Stand 01.01.2027), Ziffer 2.1 „Elternentgelte –
Allgemeines“, sagt wörtlich:

> „Als Elternentgelte gelten **alle Zahlungen, die direkt für die Inanspruchnahme
> der Eltern-Kind-Initiative aufgewendet und nicht zurückerstattet werden.** […]
> **Zusätzliche verpflichtende Entgelte wie zum Beispiel Spiel- und Materialgeld
> sind nicht zulässig.** Verpflegungsgeld […] darf zusätzlich zum Elternentgelt
> gefordert werden. Ungeachtet der wirtschaftlichen Ausgestaltung sind erhobene
> Verwaltungsentgelte auf die individuellen einkommensbezogenen Elternentgelte
> anzurechnen.“

Einordnung der Mausegarten-Positionen:

- **Aufnahmegebühr (250 €, einmalig, nicht erstattet):** fällt unter „alle
  Zahlungen für die Inanspruchnahme, die nicht zurückerstattet werden“ und ist
  damit ein zusätzliches verpflichtendes Entgelt → **unter EKI-Plus nicht
  zulässig.** Deckt sich mit dem Hinweis aus der Sprechstunde.
- **Beitragskaution (500 €):** wird beim Austritt **zurückerstattet** → **kein**
  Elternentgelt → unproblematisch.
- **Vereinsbeitrag (10 €/Monat):** Graubereich. Je nach Auslegung könnte er als
  „Verwaltungsentgelt“ gewertet werden, das auf das Elternentgelt anzurechnen
  ist. Mit KKT / Zentraler Gebührenstelle abklären.

Quelle: Richtlinie EKI-Plus (PDF):
https://stadt.muenchen.de/dam/Home/Stadtverwaltung/Referat-fuer-Bildung-und-Sport/kita/eki-plus/eki-plus-richtlinie.pdf

**To do:** Max klärt mit dem KKT. Fällt die Aufnahmegebühr weg, muss sie aus der
Kostenbox in `app/organisation-kosten/page.jsx` entfernt werden.
