import Link from "next/link";
import { business, mailHref, telHref } from "../lib/business";

export default function SiteFooter() {
  return (
    <>
    <footer>
      <div className="footer-brand">
        <Link className="footer-name" href="/">VVkanaalreiniging</Link>
        <p>VVkanaalreiniging reinigt ventilatieboxen, kanalen, ventielen en WTW-units, vervangt ventilatieboxen en geeft ventilatieadvies.</p>
      </div>
      <div><b>Pagina&apos;s</b><Link href="/">Home</Link><a href="/diensten">Onze pakketten</a><a href="/werkwijze">Werkwijze</a></div>
      <div><b>VVkanaalreiniging</b><a href="/over-ons">Over ons</a><a href="/reviews">Reviews</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a><a href="/voorwaarden">Voorwaarden</a></div>
      <div><b>Direct contact</b><a href={telHref}>{business.phoneDisplay}</a><a href={mailHref}>{business.email}</a><p>KvK: {business.chamberOfCommerce}</p><p>{business.hours}</p></div>
      <p className="footer-places">Werkgebied: Westland ({business.places.join(", ")}), {business.nearbyPlaces.slice(0, -1).join(", ")} en {business.nearbyPlaces.at(-1)}.</p>
      <p className="footer-bottom">© {new Date().getFullYear()} {business.name} <span>{business.founders} · Werkgebied: {business.area} · {business.hours}</span></p>
    </footer>
    </>
  );
}
