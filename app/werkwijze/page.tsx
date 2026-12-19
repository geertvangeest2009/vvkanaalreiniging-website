import type { Metadata } from "next";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import { Arrow, Check } from "../components/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/werkwijze" },
  title: "Werkwijze",
  description: "Bekijk hoe VVkanaalreiniging in het Westland en omstreken de reiniging van je ventilatie of WTW-unit uitvoert en netjes oplevert.",
};

export default function WerkwijzePage() {
  return (
    <main id="main-content">
      <SiteHeader />
      <section className="process section process-page">
        <div className="process-content">
          <div className="process-heading"><div><p className="eyebrow"><span /> Van bericht tot oplevering</p><h1 style={{ fontSize: "clamp(2.35rem, 4vw, 3.8rem)" }}>Heldere pakketten,<br /><em>van begin tot eind.</em></h1></div><p>We bieden drie pakketten aan: de uitgebreide reiniging van ventilatiebox, kanalen en ventielen, het reinigen van je WTW-unit inclusief het verwisselen van de filters, en het vervangen van je ventilatiebox.</p></div>
          <div className="process-steps large">
            <article><span>1</span><div><h3>Contact & afspraak</h3><p>Neem contact op via WhatsApp, telefoon of e-mail. We bespreken welk pakket bij je past en spreken de prijs en datum duidelijk af.</p></div></article>
            <article><span>2</span><div><h3>Inspectie & uitvoering</h3><p>We inspecteren je systeem en doen het werk dat bij je pakket hoort: reinigen van ventilatiebox, kanalen en ventielen, je WTW-unit reinigen, of je ventilatiebox vervangen.</p></div></article>
            <article><span>3</span><div><h3>Advies & oplevering</h3><p>We maken altijd vóór-en-na-foto’s om het resultaat te laten zien. Je krijgt ventilatieadvies en we laten de werkplek netjes achter.</p></div></article>
          </div>
        </div>
      </section>

      <section className="expect-section">
        <div className="expect-card dark"><p className="eyebrow light"><span /> Wat je mag verwachten</p><h2>Zorgvuldig in<br />jouw woning.</h2><p>Ventilatieonderhoud gebeurt binnen. Daarom werken we met aandacht voor de ruimte en leggen we uit wat we doen.</p></div>
        <div className="expect-card checks">
          <div><Check /><p><b>Een heldere afspraak</b><small>Je weet vooraf wat het pakket inhoudt en wat de prijs is.</small></p></div>
          <div><Check /><p><b>Direct contact</b><small>We helpen je graag met je vraag.</small></p></div>
          <div><Check /><p><b>Nette oplevering</b><small>Onderdelen worden teruggeplaatst en de werkplek blijft schoon.</small></p></div>
          <div><Check /><p><b>Eerlijk advies</b><small>Valt er iets op, dan vertellen we duidelijk wat een logische vervolgstap is.</small></p></div>
        </div>
      </section>

      <section className="faq-section section">
        <div><p className="eyebrow"><span /> Veelgestelde vragen</p><h2>Goed om vooraf<br />te <em>weten.</em></h2></div>
        <div className="faq-list">
          <details><summary>Wat kost een reiniging?</summary><p>De uitgebreide reiniging van ventilatiebox, kanalen en ventielen kost €199 inclusief btw. Voor het reinigen van een WTW-unit en de kanalen, inclusief nieuwe filters, is de prijs op aanvraag. Die hangt af van de grootte van de kanalen. Ook voor het vervangen van een ventilatiebox is de prijs op aanvraag. Neem contact op om een afspraak te maken.</p></details>
          <details><summary>Hoe lang duurt een reiniging?</summary><p>Dat hangt af van de woning, het aantal ventielen en de bereikbaarheid van het systeem. Bij de afspraak geven we vooraf een passende indicatie.</p></details>
          <details><summary>Moet ik iets voorbereiden?</summary><p>Zorg dat de ventilatiebox en ventielen goed bereikbaar zijn. Als er meer nodig is, geven we dat vooraf aan.</p></details>
          <details><summary>Wordt het stoffig in huis?</summary><p>We werken gericht rond de ventilatiepunten en leveren de gebruikte werkplekken netjes op.</p></details>
          <details><summary>Wanneer is controle of reiniging verstandig?</summary><p>Dat verschilt per systeem en gebruikssituatie. Vocht dat lang blijft hangen, muffe lucht, meer geluid of stof rond ventielen zijn goede redenen om het systeem te laten inspecteren.</p></details>
          <details><summary>Kan ik eerst overleggen?</summary><p>Ja. Stuur gerust een WhatsApp-bericht of e-mail met je vraag.</p></details>
        </div>
      </section>

      <section className="region-strip"><p><span /> Werkgebied Westland en omstreken</p><h2>Leg je situatie direct voor</h2><a className="button button-primary" href="/contact#contactopties">Neem contact op <Arrow /></a></section>
      <SiteFooter />
    </main>
  );
}
