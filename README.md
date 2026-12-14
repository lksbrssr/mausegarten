# Mausegarten e.V. — Website (Neuaufbau)

Ein Neuaufbau der Website der [Elterninitiative Mausegarten e.V.](https://www.mausegarten.de/),
einer kleinen Kinderkrippe in der Münchner Au.

**Testversion** — Inhalte stammen von der bestehenden Website und sollten vor
einem Live-Gang geprüft werden (insb. Datenschutz & Impressum).

## Design

- Editorial, ruhiges Layout (inspiriert von [nantesbuch.de](https://nantesbuch.de/))
- **Papierschnitt-Stil** ("Papercut"): die Illustrationen sind handgebaute,
  mehrschichtige SVGs mit weichen Schatten und Papier-Körnung — siehe
  `app/components/Papercut.jsx`. Keine Bild-Assets nötig, alles skalierbar.

## Tech

- [Next.js](https://nextjs.org/) (App Router), React 19
- Reines CSS (`app/globals.css`), keine UI-Abhängigkeiten
- Statisch generiert, deployt auf Vercel

## Entwicklung

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Produktions-Build
```

## Online-Anmeldung

Das Formular auf `/anmeldung` schickt die Angaben über `app/api/anmeldung/route.js`
per E-Mail an das Anmelde-Postfach. Gespeichert wird auf der Website nichts.

Damit der Versand funktioniert, in Vercel unter *Settings → Environment Variables*
(Production und Preview) setzen:

| Variable | Wert |
|---|---|
| `SMTP_USER` | Absender-Konto bei Google Workspace, z.B. `webmaster@mausegarten.de` |
| `SMTP_PASS` | App-Passwort dieses Kontos (Google-Konto → Sicherheit → App-Passwörter, 2-Faktor muss aktiv sein) |
| `ANMELDUNG_TO` | optional, Standard `anmeldung@mausegarten.de` |
| `SMTP_HOST` / `SMTP_PORT` | optional, Standard `smtp.gmail.com` / `465` |

Fehlen `SMTP_USER` oder `SMTP_PASS`, zeigt das Formular eine Fehlermeldung mit
Verweis auf das PDF-Formular und kontakt@mausegarten.de.

## Seiten

`/` Über uns · `/konzept` · `/organisation-kosten` · `/anmeldung` ·
`/kontakt` · `/stellenangebote` · `/impressum` · `/datenschutz`
