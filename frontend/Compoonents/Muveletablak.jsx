import React, { useEffect, useState } from "react";

export default function Muveletablak({ action, onClose, onSubmit }) {
  const [submitted, setSubmitted] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(data.entries());
    if (action.split && !values["Verseny neve"] && !values["Meghívókód"]) {
      setNotice("Add meg a verseny nevét vagy a meghívókódot.");
      return;
    }
    if (action.title === "Profil törlése" && values["A megerősítéshez írd be: TÖRLÉS"] !== "TÖRLÉS") {
      setNotice("A profil törléséhez pontosan írd be: TÖRLÉS.");
      return;
    }
    if (action.title === "Kilépés a klubból" && values["Megerősítés"] !== "Kilépek a klubból") {
      setNotice("A klubtagság változatlan maradt.");
      return;
    }
    onSubmit(action, values);
    setNotice(action.danger ? "A műveletet rögzítettük." : "A műveletet sikeresen rögzítettük.");
  }

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div className="dialog-heading">
          <div>
            <p className="section-eyebrow">Művelet</p>
            <h2 id="dialog-title">{action.title}</h2>
          </div>
          <button type="button" className="close-button" aria-label="Bezárás" onClick={onClose}>×</button>
        </div>
        {action.result ? (
          <div className="dialog-result">
            <p>{action.result}</p>
            <button className="submit-button" type="button" onClick={onClose}>Bezárás</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className={`form-fields ${action.split ? "split-fields" : ""}`}>
              {action.fields.map(([label, type, placeholder, options]) => (
                <label className="form-field" key={label}>
                  <span>{label}</span>
                  {type === "textarea" ? (
                    <textarea name={label} placeholder={placeholder} rows={3} />
                  ) : type === "select" ? (
                    <select name={label} defaultValue="" required>
                      <option value="" disabled>{placeholder}</option>
                      {options.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  ) : (
                    <input name={label} type={type} placeholder={placeholder} min={type === "number" ? "1" : undefined} required={!action.split} />
                  )}
                </label>
              ))}
            </div>
            {notice && <p className={`form-notice ${action.danger && submitted ? "notice-danger" : ""}`} role="status">{notice}</p>}
            <button className={`submit-button ${action.danger ? "danger-button" : ""}`} type="submit">Művelet végrehajtása</button>
          </form>
        )}
      </section>
    </div>
  );
}
