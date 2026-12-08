/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import HomeReviews from "./components/home-reviews";
import CleaningPackage from "./components/cleaning-package";
import ContactActions from "./components/contact-actions";
import { Arrow, Check } from "./components/icons";
import WorkResults from "./components/work-results";
import { business } from "./lib/business";

export const metadata: Metadata = { alternates: { canonical: "https://vvkanaalreiniging.nl/" } };

export default function Home() {
  return (
    <main id="main-content">
      <SiteHeader />

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Ventilatiekanalen reinigen in Westland en omstreken</p>
          <h1>Frisse lucht.<br /><em>Goed geregeld.</em></h1>
          <p className="hero-lead">
            We reinigen je ventilatiebox, kanalen en ventielen, en ook je WTW-unit, inclusief nieuwe filters.
            Dat doen we in het Westland en omstreken, van eerste afspraak tot nette oplevering.
          </p>
          <ContactActions />
          <ul className="hero-points" aria-label="Onze voordelen">
            <li><Check /> Duidelijke afspraak vooraf</li>
            <li><Check /> Werkgebied Westland en omstreken</li>
          </ul>
        </div>

        <figure className="hero-visual">
          <img className="hero-photo" src="/kanaal-na.webp" alt="Een gereinigd ventilatiekanaal, gefotografeerd tijdens het werk van VVkanaalreiniging" width="1560" height="1170" fetchPriority="high" />
          <figcaption><span>VVkanaalreiniging</span><b>Grondig werk.<br />Zichtbaar resultaat.</b><small>Eigen werk · na reiniging</small></figcaption>
        </figure>
      </section>

      <section className="confidence" aria-label="Voor wie wij werken">
        <p>Frisse lucht voor</p>
        <div>Woningen</div>
        <div>VvE&apos;s & complexen</div>
        <div>Vastgoedbeheerders</div>
      </section>

      <section className="intro section home-intro">
        <div className="intro-heading">
          <p className="eyebrow"><span /> Onze pakketten</p>
          <h2>Meer aandacht voor<br />wat je <em>niet ziet.</em></h2>
        </div>
        <div className="intro-copy">
          <p>Twee pakketten voor je ventilatiesysteem: de uitgebreide reiniging van ventilatiebox, kanalen en ventielen voor €199, en het reinigen van je WTW-unit, waarbij we ook de filters verwisselen.</p>
          <a className="text-link dark" href="/diensten">Bekijk onze pakketten <Arrow /></a>
        </div>
      </section>

      <section className="section-narrow" aria-label="Onze reinigingspakketten">
        <CleaningPackage />
      </section>

      <section className="home-work section" id="resultaten">
        <div className="home-work-heading"><div><p className="eyebrow"><span /> Ons eigen werk</p><h2>Het verschil<br />is <em>zichtbaar.</em></h2></div><div><p>We maken altijd vóór-en-na-foto’s van de werkzaamheden. Zo laten we zien wat er is gereinigd en wat het resultaat is.</p></div></div>
        <WorkResults />
      </section>

      <HomeReviews />

      <section className="home-founders">
        <div className="home-founders-copy">
          <p className="eyebrow light"><span /> VVkanaalreiniging</p>
          <h2>Twee namen.<br /><em>Persoonlijk betrokken.</em></h2>
          <p>Bij ons kun je terecht voor inspectie, reiniging en ventilatieadvies, ook voor je WTW-unit.</p>
          <a className="button button-light" href="/over-ons">Maak kennis met ons <Arrow /></a>
        </div>
        <div className="home-founders-brand">
          <p className="founders-intro-label">De mensen achter het werk</p>
          <div className="home-founders-names"><p><span>V.</span><strong>Veldhoven</strong></p><p><span>V.</span><strong>Verhagen</strong></p></div>
          <small>Persoonlijk contact · korte lijnen</small>
        </div>
      </section>

      <section className="region-strip">
        <p><span /> Actief in het Westland en omstreken</p>
        <h2>Geef frisse lucht de ruimte.</h2>
        <p className="region-places">We komen onder meer in {business.places.map(place => place.replace("-", "\u2011").replace(" ", "\u00a0")).join(", ")}.</p>
        <a className="button button-primary" href="/contact#contactopties">Neem contact op</a>
      </section>

      <SiteFooter />
    </main>
  );
}
