"use client";

import { useEffect, useRef, useState } from "react";
import {
  childBirthYearRange,
  formatDateInput,
  parseGermanDate,
  siblingBirthYearRange,
} from "../lib/datum";

const LABELS = {
  kind_name: "Name des Kindes",
  kind_geb: "Geburtsdatum des Kindes (TT.MM.JJJJ)",
  eltern1: "Name Elternteil 1",
  email: "E-Mail (gültige Adresse)",
  datenschutz: "Kenntnisnahme der Datenschutzerklärung",
};
const REQUIRED = ["kind_name", "kind_geb", "eltern1", "email"];
const MAX_SIBLINGS = 6;

const labelFor = (key) => {
  const m = /^geschwister_(\d+)$/.exec(key);
  if (m) return `Geburtsdatum Geschwisterkind ${m[1]} (TT.MM.JJJJ)`;
  return LABELS[key] || key;
};

const Req = () => <span aria-hidden="true"> *</span>;

const Fallback = () => (
  <>
    Bitte nutzt das PDF-Anmeldeformular weiter unten oder schreibt uns an{" "}
    <a href="mailto:kontakt@mausegarten.de">kontakt@mausegarten.de</a>.
  </>
);

export default function AnmeldeFormular() {
  // idle | sending | sent | error
  const [status, setStatus] = useState("idle");
  const [invalid, setInvalid] = useState([]);
  const [kindGeb, setKindGeb] = useState("");
  const [siblings, setSiblings] = useState([{ id: 0, name: "", geb: "" }]);
  const nextSiblingId = useRef(1);
  const startedAt = useRef(0);
  const noticeRef = useRef(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (invalid.length || status === "error") noticeRef.current?.focus();
  }, [invalid, status]);

  const updateSibling = (id, patch) =>
    setSiblings((list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  const addSibling = () =>
    setSiblings((list) =>
      list.length >= MAX_SIBLINGS ? list : [...list, { id: nextSiblingId.current++, name: "", geb: "" }]
    );
  const removeSibling = (id) => setSiblings((list) => list.filter((s) => s.id !== id));

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    data.datenschutz = form.elements.datenschutz.checked;
    data.t = startedAt.current;

    const missing = REQUIRED.filter((k) => !String(data[k] || "").trim());
    if (data.kind_geb) {
      const geb = parseGermanDate(data.kind_geb, childBirthYearRange());
      if (geb) data.kind_geb = geb;
      else missing.push("kind_geb");
    }
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) missing.push("email");
    data.geschwister = siblings.map((s, i) => {
      const geb = s.geb.trim();
      if (!geb) return { name: s.name.trim(), geb: "" };
      const parsed = parseGermanDate(geb, siblingBirthYearRange());
      if (!parsed) missing.push(`geschwister_${i + 1}`);
      return { name: s.name.trim(), geb: parsed || geb };
    });
    if (!data.datenschutz) missing.push("datenschutz");
    if (missing.length) {
      setInvalid([...new Set(missing)]);
      return;
    }

    setInvalid([]);
    setStatus("sending");
    try {
      const res = await fetch("/api/anmeldung", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        return;
      }
      const body = await res.json().catch(() => ({}));
      if (res.status === 400 && Array.isArray(body.fields)) {
        setInvalid(body.fields);
        setStatus("idle");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="callout sage" role="status">
        <strong>Danke, Eure Bewerbung ist bei uns angekommen!</strong> Über die
        Vergabe der Plätze entscheiden wir in der Regel bis Februar/März und
        melden uns dann bei Euch.
      </div>
    );
  }

  const isInvalid = (name) => invalid.includes(name) || undefined;

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {invalid.length > 0 && (
        <div className="callout sand" role="alert" tabIndex={-1} ref={noticeRef}>
          <strong>Bitte noch ergänzen:</strong>{" "}
          {invalid.map(labelFor).join(", ")}
        </div>
      )}
      {status === "error" && (
        <div className="callout sand" role="alert" tabIndex={-1} ref={noticeRef}>
          <strong>Das hat leider nicht geklappt.</strong> Eure Angaben sind noch
          hier im Formular, Ihr könnt es gleich noch einmal versuchen. Falls es
          weiterhin nicht klappt: <Fallback />
        </div>
      )}

      {/* Spam-Schutz: für Menschen unsichtbar, bleibt leer */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend>Kind</legend>
        <div className="form-row">
          <label>
            <span>Name des Kindes<Req /></span>
            <input type="text" name="kind_name" autoComplete="off" required aria-invalid={isInvalid("kind_name")} />
          </label>
          <label>
            <span>Geburtsdatum<Req /></span>
            <input
              type="text"
              name="kind_geb"
              inputMode="numeric"
              autoComplete="off"
              placeholder="TT.MM.JJJJ"
              maxLength={10}
              value={kindGeb}
              onChange={(e) => setKindGeb(formatDateInput(e.target.value, kindGeb))}
              required
              aria-invalid={isInvalid("kind_geb")}
            />
          </label>
        </div>
        {siblings.map((s, i) => {
          const many = siblings.length > 1;
          const n = i + 1;
          return (
            <div className="sibling" key={s.id}>
              {many && (
                <div className="sibling-head">
                  <span>Geschwisterkind {n}</span>
                  <button type="button" className="link-btn" onClick={() => removeSibling(s.id)}>
                    Entfernen
                  </button>
                </div>
              )}
              <div className="form-row">
                <label>
                  {many ? "Name" : "Geschwisterkind (falls vorhanden)"}
                  <input
                    type="text"
                    autoComplete="off"
                    aria-label={`Name Geschwisterkind ${n}`}
                    value={s.name}
                    onChange={(e) => updateSibling(s.id, { name: e.target.value })}
                  />
                </label>
                <label>
                  {many ? "Geburtsdatum" : "Geburtsdatum Geschwisterkind"}
                  <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="TT.MM.JJJJ"
                    maxLength={10}
                    aria-label={`Geburtsdatum Geschwisterkind ${n}`}
                    value={s.geb}
                    onChange={(e) => updateSibling(s.id, { geb: formatDateInput(e.target.value, s.geb) })}
                    aria-invalid={isInvalid(`geschwister_${n}`)}
                  />
                </label>
              </div>
            </div>
          );
        })}
        {siblings.length < MAX_SIBLINGS && (
          <button type="button" className="link-btn" onClick={addSibling}>
            + Weiteres Geschwisterkind
          </button>
        )}
      </fieldset>

      <fieldset>
        <legend>Eltern</legend>
        <div className="form-row">
          <label>
            <span>Name Elternteil 1<Req /></span>
            <input type="text" name="eltern1" autoComplete="name" required aria-invalid={isInvalid("eltern1")} />
          </label>
          <label>
            Name Elternteil 2
            <input type="text" name="eltern2" />
          </label>
        </div>
        <label>
          Straße / Hausnummer / PLZ
          <input type="text" name="adresse" autoComplete="street-address" />
        </label>
        <div className="form-row">
          <label>
            Telefon (privat / geschäftlich / mobil)
            <input type="tel" name="telefon" autoComplete="tel" />
          </label>
          <label>
            <span>E-Mail<Req /></span>
            <input type="email" name="email" autoComplete="email" required aria-invalid={isInvalid("email")} />
          </label>
        </div>
        <div className="form-row">
          <label>
            Elternteil 1 berufstätig als
            <input type="text" name="eltern1_beruf" placeholder="Beruf (oder leer lassen)" />
          </label>
          <label>
            Elternteil 2 berufstätig als
            <input type="text" name="eltern2_beruf" placeholder="Beruf (oder leer lassen)" />
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Sonstiges</legend>
        <label>
          Gewünschtes Eintrittsdatum
          <input type="text" name="eintritt" placeholder="z.B. September 2027" />
        </label>
        <label>
          Sonstige Anmerkungen
          <textarea name="anmerkungen" rows={3} placeholder="z.B. Freund:in von …" />
        </label>
        <label className="form-check">
          <input type="checkbox" name="datenschutz" required aria-invalid={isInvalid("datenschutz")} />
          <span>
            Ich habe die <a href="/datenschutz">Datenschutzerklärung</a> zur
            Kenntnis genommen.<Req />
          </span>
        </label>
      </fieldset>

      <p className="form-note">* Pflichtfelder</p>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Wird gesendet …" : "Bewerbung absenden →"}
      </button>
    </form>
  );
}
