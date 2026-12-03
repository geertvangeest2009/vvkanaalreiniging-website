import Link from "next/link";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import { Arrow } from "./components/icons";

export default function NotFound() {
  return (
    <main id="main-content">
      <SiteHeader />
      <section className="not-found section">
        <p className="eyebrow"><span /> Pagina niet gevonden</p>
        <h1>Deze luchtstroom<br />loopt even <em>vast.</em></h1>
        <p>De pagina bestaat niet of is verplaatst. Via de homepage vind je snel de diensten en contactmogelijkheden terug.</p>
        <Link className="button button-primary" href="/">Terug naar home <Arrow /></Link>
      </section>
      <SiteFooter />
    </main>
  );
}
