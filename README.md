# Mausegarten e.V. – Website

Website der [Elterninitiative Mausegarten e.V.](https://www.mausegarten.de/), einer
kleinen Kinderkrippe in der Münchner Au.

## Aufbau

- [Next.js](https://nextjs.org/) (App Router), React 19, reines CSS (`app/globals.css`)
- Alle Seiten sind statisch. Nur das Anmeldeformular (`app/api/anmeldung/route.js`)
  läuft als Serverfunktion.
- Texte stehen direkt in den Seiten unter `app/<seite>/page.jsx`, Bilder in
  `public/images/`, PDFs in `public/dokumente/`.

| Adresse | Datei |
|---|---|
| `/` Über uns | `app/page.jsx` |
| `/konzept` | `app/konzept/page.jsx` |
| `/organisation-kosten` | `app/organisation-kosten/page.jsx` |
| `/anmeldung` | `app/anmeldung/page.jsx`, Formular in `app/components/AnmeldeFormular.jsx` |
| `/kontakt` | `app/kontakt/page.jsx` |
| `/stellenangebote` | `app/stellenangebote/page.jsx` |
| `/mitglieder-bereich` | `app/mitglieder-bereich/page.jsx` (nicht in Suchmaschinen) |
| `/impressum`, `/datenschutz` | `app/impressum/page.jsx`, `app/datenschutz/page.jsx` |

Adressen der alten Strato-Website (z.B. `/Anmeldung/`, `/Ueber-uns/`) leitet
`app/[...alt]/page.jsx` dauerhaft auf die neuen Seiten um.

## Entwicklung

Node.js 20.9 oder neuer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Produktions-Build
```

Änderungen am besten als Pull Request: Netlify baut dafür automatisch eine
Vorschau. Was auf `main` landet, geht sofort live.

## Betrieb

| Was | Wo | Zugang |
|---|---|---|
| Code | GitHub | Konto des Vereins (website@mausegarten.de) |
| Hosting | Netlify (kostenloser Plan), baut jeden Push auf `main` | Konto website@mausegarten.de |
| Domain und DNS | Strato | Kunden-Login des Vereins, siehe Handbuch |
| E-Mail | Google Workspace | Admin-Konsole des Vereins |

DNS bei Strato: Der A-Record der Domain und der CNAME für `www` zeigen auf
Netlify (die Werte stehen in Netlify unter *Domain management*). MX- und
TXT-Einträge gehören zu Google Workspace und dürfen nicht geändert werden,
sonst kommen keine E-Mails mehr an.

## Online-Anmeldung

Das Formular auf `/anmeldung` schickt jede Bewerbung per E-Mail an
anmeldung@mausegarten.de. Auf der Website wird nichts gespeichert.

In Netlify unter *Site configuration → Environment variables* setzen:

| Variable | Wert |
|---|---|
| `SMTP_PASS` | **Pflicht.** App-Passwort von website@mausegarten.de (Google-Konto → Sicherheit → Bestätigung in zwei Schritten → App-Passwörter) |
| `SMTP_USER` | optional, Standard `website@mausegarten.de` |
| `ANMELDUNG_TO` | optional, Standard `anmeldung@mausegarten.de` |
| `SMTP_HOST` / `SMTP_PORT` | optional, Standard `smtp.gmail.com` / `465` |

Fehlt `SMTP_PASS` oder scheitert der Versand, sehen Eltern eine Fehlermeldung
mit Verweis auf das PDF-Formular und kontakt@mausegarten.de. Ihre Eingaben
bleiben im Formular erhalten.

## Übergabe

Wer das Amt „Website“ übernimmt, braucht das Passwort von
website@mausegarten.de (darüber laufen GitHub und Netlify) und den
Strato-Kunden-Login.
