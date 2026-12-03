import type { Metadata } from "next";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import PageHero from "../components/page-hero";
import CleaningPackage from "../components/cleaning-package";
import { Arrow } from "../components/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/diensten" },
  title: "Ons pakket",
  description: "Eén pakket in het Westland en omstreken: inspectie van de ventilatiebox, reiniging van box, kanalen en ventielen, en ventilatieadvies.",
};

export default function DienstenPage() {
  return (
    <main id="main-content">
      <SiteHeader />
      <PageHero
        eyebrow="Eén compleet pakket"
        title={<>Alles voor een<br /><em>frisse luchtstroom.</em></>}
        text="Bij onze uitgebreide reiniging zijn de inspectie van de ventilatiebox, het reinigen van de box, kanalen en ventielen en ventilatieadvies inbegrepen."
        showAction={false}
      />

      <section className="section" id="pakket">
        <CleaningPackage />
      </section>

      <section className="signals-section services-signals">
        <div className="signals-copy">
          <p className="eyebrow"><span /> Wanneer reinigen?</p>
          <h2>Herken je één van<br />deze signalen?</h2>
          <p>Een ventilatiesysteem werkt meestal buiten beeld. Veranderingen in vocht, geur, geluid of stof zijn daarom goede redenen om het systeem te laten inspecteren.</p>
          <a className="button button-primary" href="/contact#contactopties">Bespreek je vraag <Arrow /></a>
        </div>
        <div className="signals-list">
          <div><span>01</span><p><b>Beslagen spiegels</b><small>Vocht blijft na het douchen langer hangen.</small></p></div>
          <div><span>02</span><p><b>Muffe lucht</b><small>Geurtjes verdwijnen minder snel uit de ruimte.</small></p></div>
          <div><span>03</span><p><b>Meer geluid</b><small>De ventilatie klinkt harder of anders dan normaal.</small></p></div>
          <div><span>04</span><p><b>Stof bij ventielen</b><small>Donkere randjes ontstaan rond de afzuigpunten.</small></p></div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
