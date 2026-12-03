import { Check } from "./icons";
import { cleaningPackage } from "../lib/package";

export default function CleaningPackage() {
  return (
    <article className="cleaning-package">
      <div className="cleaning-package-copy">
        <p className="eyebrow"><span /> Eén compleet pakket</p>
        <h2>{cleaningPackage.name}</h2>
        <p>Alle onderstaande werkzaamheden horen bij hetzelfde pakket. Je hoeft geen losse diensten te kiezen.</p>
        <div className="package-price"><strong>€199</strong><span>inclusief btw · voor het complete pakket</span></div>
        <a className="button button-primary" href="/contact#contactopties">Maak een afspraak</a>
        <p className="package-appointment">We werken op afspraak.</p>
      </div>
      <ul aria-label="Inbegrepen werkzaamheden">
        {cleaningPackage.items.map(item => <li key={item}><Check /><span>{item}</span></li>)}
      </ul>
    </article>
  );
}
