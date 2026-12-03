"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

const results = [
  { id: "kanaal", label: "Ventilatiekanaal", before: "kanaal-voor.jpeg", after: "kanaal-na.jpeg", description: "Bekijk de binnenzijde van een ventilatiekanaal vóór en na reiniging." },
  { id: "box", label: "Ventilatiebox", before: "ventilatiebox-voor.jpeg", after: "ventilatiebox-na.jpeg", description: "De ventilatiebox wordt geopend en zorgvuldig gereinigd." },
  { id: "ventiel", label: "Ventiel", before: "ventiel-voor.jpeg", after: "ventiel-na.jpeg", description: "Ook de ventielen maken deel uit van het complete reinigingspakket." },
];

export default function WorkResults() {
  const [selected, setSelected] = useState(0);
  const result = results[selected];
  return (
    <div className="work-results">
      <div className="work-result-options" role="group" aria-label="Kies een onderdeel om het resultaat te bekijken">
        {results.map((item, index) => <button key={item.id} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>)}
      </div>
      <p className="work-result-description" aria-live="polite">{result.description}</p>
      <div className="project-pair">
        {[{ label: "Vóór reiniging", image: result.before }, { label: "Na reiniging", image: result.after }].map(item => <figure key={item.image}>
          <a href={`/${item.image}`} target="_blank" rel="noreferrer" aria-label={`Open foto: ${result.label.toLowerCase()} ${item.label.toLowerCase()}`}><img src={`/${item.image.replace(".jpeg", ".webp")}`} alt={`${result.label} ${item.label.toLowerCase()}, eigen werk van VVkanaalreiniging`} loading="lazy" decoding="async" width="1560" height="1170" /></a>
          <figcaption><b>{item.label}</b><span>{result.label}</span></figcaption>
        </figure>)}
      </div>
      <p className="work-result-caption">Foto’s van ons eigen werk. Klik op een foto om deze groter te bekijken.</p>
    </div>
  );
}
