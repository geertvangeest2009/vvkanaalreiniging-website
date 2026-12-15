import type { Metadata } from "next";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import PageHero from "../components/page-hero";
import CleaningPackage from "../components/cleaning-package";
import { Arrow } from "../components/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/diensten" },
  title: "Onze pakketten",
  description: "Drie pakketten in het Westland en omstreken: uitgebreide reiniging van ventilatiebox, kanalen en ventielen (€199), WTW-unit reinigen inclusief filters verwisselen, en ventilatiebox vervangen.",
};

export default function DienstenPage() {
  return (
    <main id="main-content">
      <SiteHeader />
      <PageHero
        eyebrow="Onze pakketten"
        title={<>Alles voor een<br /><em>frisse luchtstroom.</em></>}
        text="Kies de uitgebreide reiniging van je ventilatiebox, kanalen en ventielen, laat je WTW-unit reinigen inclusief nieuwe filters, of laat je ventilatiebox vervangen."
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
