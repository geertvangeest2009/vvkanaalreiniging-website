import type { Metadata } from "next";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import PageHero from "../components/page-hero";
import { business, mailHref } from "../lib/business";

export const metadata: Metadata = {
  alternates: { canonical: "/voorwaarden" },
  title: "Voorwaarden",
  description: "Lees hoe aanvragen, offertes en afspraken bij VVkanaalreiniging verlopen.",
};

export default function TermsPage() {
  return (
    <main id="main-content">
      <SiteHeader />
      <PageHero
        eyebrow="Voorwaarden"
        title={<>Duidelijke afspraken,<br /><em>vooraf vastgelegd.</em></>}
        text="Hier staan de uitgangspunten voor aanvragen, afspraken, betalingen en klachten."
      />
      <section className="legal-page section">
        <div className="legal-intro">
          <p className="eyebrow"><span /> Zo werken we</p>
          <h2>Zakelijk helder<br />en <em>begrijpelijk.</em></h2>
          <p>Hier lees je hoe een aanvraag verloopt. De prijs, planning en afspraken over de uitvoering staan in de offerte of opdrachtbevestiging.</p>
        </div>
        <div className="legal-content">
          <article><h3>1. Aanvraag en offerte</h3><p>Een bericht via WhatsApp of e-mail is nog geen definitieve afspraak. De opdracht ontstaat nadat VVkanaalreiniging de werkzaamheden, prijs en datum schriftelijk heeft bevestigd en de klant daarmee akkoord is gegaan.</p></article>
          <article><h3>2. Prijzen</h3><p>De uitgebreide reiniging kost €199 inclusief btw. Alle werkzaamheden binnen dat pakket zijn inbegrepen, zonder toeslagen. Voor het reinigen van een WTW-unit en de kanalen, inclusief het verwisselen van de filters, geldt een prijs op aanvraag. Die hangt af van de grootte van de kanalen. Ook voor het vervangen van een ventilatiebox geldt een prijs op aanvraag. We werken op afspraak en bevestigen de werkzaamheden, prijs en datum vooraf.</p></article>
          <article><h3>3. Uitvoering</h3><p>De klant zorgt dat het ventilatiesysteem, de ventielen en relevante ruimtes veilig bereikbaar zijn. VVkanaalreiniging voert de bevestigde werkzaamheden zorgvuldig uit en meldt bijzonderheden die tijdens de uitvoering zichtbaar worden.</p></article>
          <article><h3>4. Betaling</h3><p>Het betalingsmoment en een eventuele aanbetaling worden in de opdrachtbevestiging vermeld. De betaalwijze wordt persoonlijk afgesproken. Bij een aanvraag via deze website wordt geen betaling gevraagd.</p></article>
          <article><h3>5. Vragen of klachten</h3><p>Een vraag of klacht kan zo snel mogelijk na de werkzaamheden worden gemeld via <a href={mailHref}>{business.email || "E-mailadres volgt binnenkort"}</a>. We nemen contact op om de situatie te beoordelen en samen naar een passende oplossing te zoeken.</p></article>
          <article><h3>6. Afspraken per opdracht</h3><p>De voorwaarden die bij de offerte of opdrachtbevestiging worden meegestuurd zijn leidend. De inhoud van deze website geeft algemene uitleg over onze werkwijze.</p></article>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
