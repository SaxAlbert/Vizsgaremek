import React from "react";

export default function Akciokartya({ action, index, onOpen }) {
  return (
    <article className={`action-card card-tone-${index % 2}`}>
      <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
      <h2>{action.title}</h2>
      <p>{action.description}</p>
      <button className="outline-button" type="button" onClick={onOpen}>Megnyitás</button>
    </article>
  );
}
