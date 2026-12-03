"use client";

import { FormEvent, useState } from "react";
import { whatsappHref } from "./components/whatsapp-link";
import { business, mailHref } from "./lib/business";

const signals = [
  { id: "vocht", label: "Vocht blijft lang hangen" },
  { id: "geur", label: "Muffe lucht of geurtjes" },
  { id: "geluid", label: "Meer geluid dan normaal" },
  { id: "stof", label: "Stof rond de ventielen" },
];

export default function VentilationCheck() {
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggle = (id: string) => {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const naam = String(formData.get("naam") || "");
    const postcode = String(formData.get("postcode") || "");
    const woningtype = String(formData.get("woningtype") || "Niet opgegeven");
    const selectedLabels = signals.filter((signal) => selected.includes(signal.id)).map((signal) => signal.label);
    const message = encodeURIComponent(
      `Hallo, ik wil graag mijn ventilatie laten inspecteren.\n\nNaam: ${naam}\nPostcode: ${postcode}\nType pand: ${woningtype}\nSignalen: ${selectedLabels.length ? selectedLabels.join(", ") : "Geen geselecteerd"}`
    );
    setSubmitted(true);
    window.location.href = `${whatsappHref.split("?text=")[0]}?text=${message}`;
  };

  return (
    <div className="check-grid">
      <div className="check-panel">
        <p className="panel-label">Snelle ventilatiecheck</p>
        <h3>Wat herken je<br />in jouw woning?</h3>
        <p className="panel-intro">Selecteer één of meer signalen. Je ziet meteen wat een logische volgende stap is.</p>
        <div className="signal-options">
          {signals.map((signal) => (
            <button
              className={selected.includes(signal.id) ? "signal-option active" : "signal-option"}
              key={signal.id}
              onClick={() => toggle(signal.id)}
              type="button"
              aria-pressed={selected.includes(signal.id)}
            >
              <span>{selected.includes(signal.id) ? "✓" : "+"}</span>{signal.label}
            </button>
          ))}
        </div>
        <div className={selected.length ? "check-result visible" : "check-result"} aria-live="polite">
          <span>{selected.length ? "✓" : "i"}</span>
          <p>
            <b>{selected.length > 1 ? "Een grondige ventilatiecheck is slim." : selected.length === 1 ? "Laat dit signaal even controleren." : "Vink aan wat je herkent."}</b>
            <small>{selected.length ? `Je herkent ${selected.length} ${selected.length === 1 ? "signaal" : "signalen"}. We bekijken de ventielen, kanalen en luchtstroom in samenhang.` : "Ook zonder duidelijke klachten kan preventieve controle passend zijn."}</small>
          </p>
        </div>
      </div>

      <div className="contact-panel" id="contact">
        <p className="panel-label">Vrijblijvend contact</p>
        <h3>Laat ons<br />even meekijken.</h3>
        <p className="panel-intro">Vertel kort om welke woning het gaat. Dan ontvang je een heldere indicatie van de aanpak.</p>
        <div className="contact-direct">
          <a href={whatsappHref} target="_blank" rel="noreferrer"><span>WhatsApp</span> {business.phoneDisplay}</a>
          <a href={mailHref}><span>Mail</span> {business.email || "E-mailadres volgt binnenkort"}</a>
        </div>
        {submitted ? (
          <div className="form-success" role="status">
            <span>✓</span>
            <h4>Je aanvraag staat klaar.</h4>
            <p>WhatsApp is geopend met jouw gegevens. Controleer het bericht en verstuur het naar VVkanaalreiniging.</p>
            <button type="button" onClick={() => setSubmitted(false)}>Nog een aanvraag bekijken</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>
              Naam
              <input name="naam" placeholder="Jouw naam" required />
            </label>
            <div className="form-row">
              <label>
                Postcode
                <input name="postcode" placeholder="1234 AB" required />
              </label>
              <label>
                Type pand
                <select name="woningtype" defaultValue="">
                  <option value="" disabled>Kies...</option>
                  <option>Appartement</option>
                  <option>Woning</option>
                  <option>VvE / appartementencomplex</option>
                  <option>Verhuurd vastgoed</option>
                  <option>Bedrijfspand</option>
                  <option>Anders</option>
                </select>
              </label>
            </div>
            <button className="form-submit" type="submit">Open WhatsApp met aanvraag <span>→</span></button>
            <small className="form-note">Je controleert en verstuurt het bericht zelf · <a href="/privacy">Privacy</a></small>
          </form>
        )}
      </div>
    </div>
  );
}
