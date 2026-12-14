import nodemailer from "nodemailer";
import { childBirthYearRange, parseGermanDate, siblingBirthYearRange } from "../../lib/datum";

// Nimmt die Online-Anmeldung entgegen und schickt sie per E-Mail an das
// Anmelde-Postfach des Vereins. Auf der Website selbst wird nichts gespeichert.
//
// Konfiguration (Netlify → Site configuration → Environment variables):
//   SMTP_PASS      App-Passwort des Absender-Kontos (Pflicht)
//   SMTP_USER      Absender-Konto, Standard: website@mausegarten.de
//   SMTP_HOST      Standard: smtp.gmail.com (Google Workspace)
//   SMTP_PORT      Standard: 465
//   ANMELDUNG_TO   Empfänger, Standard: anmeldung@mausegarten.de

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FIELDS = [
  ["kind_name", "Name des Kindes"],
  ["kind_geb", "Geburtsdatum"],
  ["eltern1", "Name Elternteil 1"],
  ["eltern2", "Name Elternteil 2"],
  ["adresse", "Straße / Hausnummer / PLZ"],
  ["telefon", "Telefon"],
  ["email", "E-Mail"],
  ["eltern1_beruf", "Elternteil 1 berufstätig als"],
  ["eltern2_beruf", "Elternteil 2 berufstätig als"],
  ["eintritt", "Gewünschtes Eintrittsdatum"],
  ["anmerkungen", "Sonstige Anmerkungen"],
];

const REQUIRED = ["kind_name", "kind_geb", "eltern1", "email"];

const MAX_LEN = { anmerkungen: 3000 };
const MAX_SIBLINGS = 6;
const DEFAULT_MAX = 300;
const MIN_FILL_MS = 3000; // schneller ausgefüllt = sehr wahrscheinlich ein Bot

const json = (body, status = 200) => Response.json(body, { status });

const clean = (v, max) =>
  typeof v === "string" ? v.replace(/\r\n?/g, "\n").trim().slice(0, max) : "";

const oneLine = (v) => v.replace(/[\r\n]+/g, " ").trim();

function formatDate(v) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : v;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }

  // Spam-Schutz: verstecktes Feld ausgefüllt oder Formular zu schnell
  // abgeschickt. Bots bekommen eine Erfolgsmeldung, es wird nichts versendet.
  const started = Number(body.t);
  if (clean(body.website, 200) || !started || Date.now() - started < MIN_FILL_MS) {
    return json({ ok: true });
  }

  const data = {};
  for (const [key] of FIELDS) {
    const value = clean(body[key], MAX_LEN[key] ?? DEFAULT_MAX);
    data[key] = key === "anmerkungen" ? value : oneLine(value);
  }

  const missing = REQUIRED.filter((k) => !data[k]);
  if (data.kind_geb) {
    const geb = parseGermanDate(data.kind_geb, childBirthYearRange());
    if (geb) data.kind_geb = geb;
    else missing.push("kind_geb");
  }
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) missing.push("email");

  // Geschwisterkinder: Liste aus { name, geb }. Leere Zeilen werden
  // übersprungen, die Nummer bleibt die der Zeile im Formular.
  const siblings = [];
  const rawSiblings = Array.isArray(body.geschwister) ? body.geschwister.slice(0, MAX_SIBLINGS) : [];
  rawSiblings.forEach((s, i) => {
    const name = oneLine(clean(s?.name, 100));
    const gebRaw = oneLine(clean(s?.geb, 20));
    if (!name && !gebRaw) return;
    let geb = "";
    if (gebRaw) {
      geb = parseGermanDate(gebRaw, siblingBirthYearRange()) || "";
      if (!geb) missing.push(`geschwister_${i + 1}`);
    }
    siblings.push({ name, geb });
  });

  if (body.datenschutz !== true) missing.push("datenschutz");
  if (missing.length) return json({ error: "invalid", fields: [...new Set(missing)] }, 400);

  const SMTP_USER = process.env.SMTP_USER || "website@mausegarten.de";
  const SMTP_PASS = process.env.SMTP_PASS;
  if (!SMTP_PASS) {
    console.error("[anmeldung] SMTP_PASS fehlt – Formular nicht verbunden");
    return json({ error: "not_configured" }, 503);
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const to = process.env.ANMELDUNG_TO || "anmeldung@mausegarten.de";
  const received = new Date().toLocaleString("de-DE", { timeZone: "Europe/Berlin" });

  const lines = FIELDS.map(([key, label]) => {
    const value = key.endsWith("_geb") ? formatDate(data[key]) : data[key];
    return `${label}:\n${value || "–"}\n`;
  });
  const siblingText = siblings.length
    ? siblings
        .map((s, i) => `${i + 1}. ${s.name || "(ohne Namen)"}${s.geb ? `, geb. ${s.geb}` : ""}`)
        .join("\n")
    : "–";
  lines.splice(2, 0, `Geschwisterkinder:\n${siblingText}\n`);

  const text = [
    "Neue Online-Anmeldung über mausegarten.de",
    `Eingegangen am ${received}`,
    "",
    ...lines,
    "Datenschutzhinweis: zur Kenntnis genommen",
    "",
    "Antworten auf diese E-Mail gehen direkt an die Familie.",
  ].join("\n");

  try {
    await transporter.sendMail({
      from: { name: "Mausegarten Website", address: SMTP_USER },
      to,
      replyTo: { name: oneLine(data.eltern1), address: data.email },
      subject: oneLine(`Online-Anmeldung: ${data.kind_name} (geb. ${formatDate(data.kind_geb)})`),
      text,
    });
  } catch (err) {
    // Keine Formulardaten ins Log schreiben, nur den Fehlercode.
    console.error("[anmeldung] Versand fehlgeschlagen:", err?.code || err?.responseCode || "unknown");
    return json({ error: "send_failed" }, 502);
  }

  return json({ ok: true });
}
