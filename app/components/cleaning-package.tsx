import { Check } from "./icons";
import { packages } from "../lib/package";

export default function CleaningPackages() {
  return (
    <div className="cleaning-packages">
      {packages.map(pkg => (
        <article className="cleaning-package" id={pkg.id} key={pkg.id}>
          <div className="cleaning-package-copy">
            <p className="eyebrow"><span /> {pkg.label}</p>
            <h2>{pkg.name}</h2>
            <p>{pkg.intro}</p>
            {pkg.price
              ? <div className="package-price"><strong>{pkg.price}</strong><span>{pkg.priceNote}</span></div>
              : <p className="package-price-text">{pkg.priceNote}</p>}
            <a className="button button-primary" href="/contact#contactopties">Maak een afspraak</a>
            <p className="package-appointment">We werken op afspraak.</p>
          </div>
          <ul aria-label={`Inbegrepen bij ${pkg.name}`}>
            {pkg.items.map(item => <li key={item}><Check /><span>{item}</span></li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}
