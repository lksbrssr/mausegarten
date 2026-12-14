// Datumseingabe im deutschen Format TT.MM.JJJJ, unabhängig von der Sprache
// des Browsers (ein <input type="date"> zeigt z.B. in einem englischen
// Browser MM/DD/YYYY und erlaubt sechsstellige Jahre).

const SEP = "[.\\/\\-\\s,]";

// Formatiert die Eingabe während des Tippens: setzt die Punkte selbst,
// ergänzt eine führende Null, wenn nach einer Ziffer ein Trennzeichen
// getippt wird ("1." → "01."), und begrenzt auf TT.MM.JJJJ.
// `prev` ist der bisherige Wert, damit Löschen nicht sofort wieder einen
// Punkt anhängt.
export function formatDateInput(raw, prev = "") {
  let value = String(raw ?? "");
  const deleting = value.length < prev.length;

  const iso = /^\s*(\d{4})-(\d{1,2})-(\d{1,2})\s*$/.exec(value);
  if (iso) value = `${iso[3]}.${iso[2]}.${iso[1]}`;

  value = value.replace(new RegExp(`(^|${SEP})(\\d)(?=${SEP})`, "g"), "$10$2");

  const endsWithSep = new RegExp(`${SEP}$`).test(value);
  const digits = value.replace(/\D/g, "").slice(0, 8);
  const day = digits.slice(0, 2);
  const month = digits.slice(2, 4);
  const year = digits.slice(4, 8);

  let out = day;
  if (digits.length > 2 || (digits.length === 2 && (!deleting || endsWithSep))) out += ".";
  out += month;
  if (digits.length > 4 || (digits.length === 4 && (!deleting || endsWithSep))) out += ".";
  out += year;
  return out;
}

// Prüft ein Datum im Format TT.MM.JJJJ (auch T.M.JJJJ oder JJJJ-MM-TT) und
// gibt es einheitlich als TT.MM.JJJJ zurück, sonst null.
export function parseGermanDate(value, { minYear = 1900, maxYear = 2100 } = {}) {
  const s = String(value ?? "").trim();
  let m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(s);
  let day, month, year;
  if (m) [, day, month, year] = m;
  else if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s))) [, year, month, day] = m;
  else return null;

  const d = Number(day);
  const mo = Number(month);
  const y = Number(year);
  if (y < minYear || y > maxYear) return null;
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) {
    return null;
  }
  return `${String(d).padStart(2, "0")}.${String(mo).padStart(2, "0")}.${y}`;
}

// Plausibler Bereich für das Geburtsdatum eines Krippenkindes. Großzügig
// gewählt, damit auch Geschwister-Anmeldungen und erwartete Geburten
// durchgehen.
export function childBirthYearRange(now = new Date()) {
  const y = now.getFullYear();
  return { minYear: y - 10, maxYear: y + 1 };
}

// Geschwister können deutlich älter sein als das angemeldete Kind.
export function siblingBirthYearRange(now = new Date()) {
  const y = now.getFullYear();
  return { minYear: y - 30, maxYear: y + 1 };
}
