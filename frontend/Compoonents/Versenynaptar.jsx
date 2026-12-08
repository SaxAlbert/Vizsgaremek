import React from "react";
import { esemenyek } from "../Adatok.js";

export default function Versenynaptar({ monthDate, setMonthDate, selectedDate, setSelectedDate }) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const monthEvents = esemenyek.filter((event) => event.year === year && event.month === month);
  const selectedEvents = monthEvents.filter((event) => event.day === selectedDate);
  const monthName = new Intl.DateTimeFormat("hu-HU", { year: "numeric", month: "long" }).format(monthDate);
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);

  function shiftMonth(amount) {
    setMonthDate(new Date(year, month + amount, 1));
    setSelectedDate(null);
  }

  return (
    <div className="calendar-layout">
      <section className="calendar-box" aria-label="Versenynaptár">
        <div className="calendar-title-row">
          <div>
            <p className="section-eyebrow">Versenynaptár</p>
            <h2>{monthName}</h2>
          </div>
          <div className="month-controls">
            <button type="button" aria-label="Előző hónap" onClick={() => shiftMonth(-1)}>←</button>
            <button type="button" aria-label="Következő hónap" onClick={() => shiftMonth(1)}>→</button>
          </div>
        </div>
        <div className="calendar-grid calendar-weekdays">
          {["H", "K", "Sze", "Cs", "P", "Szo", "V"].map((day) => <span key={day}>{day}</span>)}
        </div>
        <div className="calendar-grid calendar-days">
          {cells.map((day, index) => {
            const hasEvent = day && monthEvents.some((event) => event.day === day);
            return day ? (
              <button
                type="button"
                key={`${year}-${month}-${day}`}
                className={`${hasEvent ? "has-event" : ""} ${selectedDate === day ? "selected-day" : ""}`}
                aria-label={`${day}. ${monthName}${hasEvent ? ", verseny" : ""}`}
                onClick={() => setSelectedDate(selectedDate === day ? null : day)}
              >
                {day}
                {hasEvent && <span className="day-dot" aria-hidden="true" />}
              </button>
            ) : <span className="empty-day" key={`empty-${index}`} />;
          })}
        </div>
      </section>
      <aside className="calendar-agenda">
        <p className="section-eyebrow">{selectedDate ? `${selectedDate}. ${monthName}` : "Ebben a hónapban"}</p>
        {selectedDate ? (
          selectedEvents.length ? selectedEvents.map((event) => (
            <div className="agenda-item" key={event.id}>
              <h3>{event.title}</h3>
              <p>{event.club}</p>
            </div>
          )) : <p className="empty-agenda">Ezen a napon nincs meghirdetett verseny.</p>
        ) : monthEvents.length ? monthEvents.map((event) => (
          <div className="agenda-item" key={event.id}>
            <p>{event.day}. nap</p>
            <h3>{event.title}</h3>
            <p>{event.club}</p>
          </div>
        )) : <p className="empty-agenda">Ebben a hónapban nincs meghirdetett verseny.</p>}
      </aside>
    </div>
  );
}
