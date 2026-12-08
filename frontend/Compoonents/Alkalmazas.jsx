import React, { useMemo, useState } from "react";
import { esemenyek, korabbiVersenyek, muveletek, navigaciosElemek, oldalSzovegek } from "../Adatok.js";
import Akciokartya from "./Akciokartya.jsx";
import Muveletablak from "./Muveletablak.jsx";
import Versenykartya from "./Versenykartya.jsx";
import Versenynaptar from "./Versenynaptar.jsx";

export default function Alkalmazas() {
  const [activePage, setActivePage] = useState("home");
  const [dialogAction, setDialogAction] = useState(null);
  const [joinedEvents, setJoinedEvents] = useState(() => new Set());
  const [monthDate, setMonthDate] = useState(new Date(2026, 11, 1));
  const [selectedDate, setSelectedDate] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const copy = oldalSzovegek[activePage];
  const monthLabel = useMemo(() => new Intl.DateTimeFormat("hu-HU", { year: "numeric", month: "long" }).format(monthDate), [monthDate]);

  function toggleJoined(eventId) {
    setJoinedEvents((previous) => {
      const next = new Set(previous);
      if (next.has(eventId)) next.delete(eventId);
      else next.add(eventId);
      return next;
    });
  }

  function onActionSubmit(action, values) {
    if (action.title === "Verseny indítása vagy csatlakozás") {
      const name = values["Verseny neve"] || values["Meghívókód"];
      setStatusMessage(name ? `A(z) „${name}” verseny művelete rögzítve.` : "Add meg a verseny nevét vagy a meghívókódot.");
    } else {
      setStatusMessage(`${action.title}: sikeres.`);
    }
  }

  return (
    <main className="app-shell">
      <nav className="main-nav" aria-label="Fő navigáció">
        {navigaciosElemek.map(([id, number, label]) => (
          <button key={id} type="button" className={activePage === id ? "active" : ""} aria-current={activePage === id ? "page" : undefined} onClick={() => { setActivePage(id); setStatusMessage(""); }}>
            <span>{number}</span>{label}
          </button>
        ))}
      </nav>
      <div className="content-panel">
        <header className="page-intro">
          <p className="section-eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className="intro-description">{copy.description}</p>
        </header>

        {activePage === "home" && (
          <section className="home-events">
            <div className="section-heading">
              <div>
                <p className="section-eyebrow">Következő események</p>
                <h2>A klubjaid versenyei</h2>
              </div>
              <span className="count-badge">{esemenyek.length} verseny</span>
            </div>
            <div className="event-list">
              {esemenyek.map((event, index) => <Versenykartya key={event.id} event={event} index={index} joined={joinedEvents.has(event.id)} onToggle={() => toggleJoined(event.id)} />)}
            </div>
          </section>
        )}

        {activePage === "club" && (
          <section className="club-content">
            <Versenynaptar monthDate={monthDate} setMonthDate={setMonthDate} selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
            <div className="event-columns">
              <section>
                <h2>Jövőbeli versenyek</h2>
                <div className="compact-event-list">
                  {esemenyek.map((event) => (
                    <article className="compact-event" key={event.id}>
                      <div><p className="club-name">{event.club}</p><h3>{event.title}</h3><p>{event.date}</p></div>
                      <button type="button" className={`compact-join ${joinedEvents.has(event.id) ? "is-joined" : ""}`} aria-pressed={joinedEvents.has(event.id)} onClick={() => toggleJoined(event.id)}>{joinedEvents.has(event.id) ? "Jelentkezve" : "Csatlakozom"}</button>
                    </article>
                  ))}
                </div>
              </section>
              <section>
                <h2>Korábbi versenyek</h2>
                <div className="compact-event-list">
                  {korabbiVersenyek.map((event) => <article className="past-event" key={event.title}><p className="club-name">{event.club}</p><h3>{event.title}</h3><p>{event.date}</p></article>)}
                </div>
              </section>
            </div>
          </section>
        )}

        {(activePage === "profile" || activePage === "club" || activePage === "tournament") && (
          <section className="action-grid" aria-label={`${copy.title} műveletek`}>
            {muveletek[activePage].map((action, index) => <Akciokartya key={action.title} action={action} index={index} onOpen={() => { setDialogAction(action); setStatusMessage(""); }} />)}
          </section>
        )}
        {statusMessage && <p className="global-status" role="status">{statusMessage}</p>}
        <footer className="content-footer">
          <span>KLUB / VERSENY</span>
          <span>{monthLabel}</span>
        </footer>
      </div>
      {dialogAction && <Muveletablak key={dialogAction.title} action={dialogAction} onClose={() => setDialogAction(null)} onSubmit={onActionSubmit} />}
    </main>
  );
}
