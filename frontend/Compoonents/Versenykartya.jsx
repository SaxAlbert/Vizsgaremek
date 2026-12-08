import React from "react";

export default function Versenykartya({ event, index, joined, onToggle }) {
  return (
    <article className="event-card">
      <div className="event-heading">
        <div>
          <p className="club-name">{event.club}</p>
          <h3>{event.title}</h3>
        </div>
        <span className="event-number">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="event-meta">
        <strong>{event.date}</strong>
        <span>{event.location}</span>
      </div>
      <button className={`join-button ${joined ? "is-joined" : ""}`} type="button" aria-pressed={joined} onClick={onToggle}>
        {joined ? "Jelentkezve" : "Csatlakozom"}
      </button>
    </article>
  );
}
