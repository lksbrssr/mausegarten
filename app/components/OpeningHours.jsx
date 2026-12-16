const days = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"];

export default function OpeningHours() {
  return (
    <div className="panel">
      <h3>Öffnungszeiten</h3>
      <ul className="hours">
        {days.map((d) => (
          <li key={d}>
            <span>{d}</span>
            <span>8:00 – 15:00</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
