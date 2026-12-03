import type { Metadata } from "next";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import PageHero from "../components/page-hero";
import { business, mailHref } from "../lib/business";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy",
  description: "Lees hoe VVkanaalreiniging omgaat met persoonsgegevens en contactgegevens.",
};

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <SiteHeader />
      <PageHero
        eyebrow="Privacy"
        title={<>Duidelijk over<br /><em>jouw gegevens.</em></>}
        text="We gebruiken jouw gegevens alleen om je vraag te beantwoorden, een afspraak te maken en het afgesproken werk uit te voeren."
      />

      <section className="legal-page section">
        <div className="legal-intro">
          <p className="eyebrow"><span /> Privacyverklaring</p>
          <h2>Kort, begrijpelijk<br />en <em>transparant.</em></h2>
          <p>Deze privacyverklaring geldt voor de website, reviews en het directe contact met {business.name}.</p>
        </div>
        <div className="legal-content">
          <article>
            <h3>Welke gegevens gebruiken we?</h3>
            <p>Als je contact opneemt, kunnen we jouw naam, telefoonnummer, e-mailadres, postcode, type pand en de informatie die je zelf over het ventilatiesysteem deelt gebruiken.</p>
          </article>
          <article>
            <h3>Waarvoor gebruiken we die gegevens?</h3>
            <p>Om je vraag te beantwoorden, een prijs- of aanpakindicatie te geven, een afspraak te plannen, de opdracht uit te voeren en aan normale administratieve verplichtingen te voldoen.</p>
          </article>
          <article>
            <h3>Online betalen</h3>
            <p>Je betaalt niet op deze website. De betaalwijze en het betaalmoment worden persoonlijk afgesproken. We vragen op deze website niet om bank- of kaartgegevens.</p>
          </article>
          <article>
            <h3>Reviews</h3>
            <p>Nieuwe reviews plaats je op Google. Als je op de Google-link klikt, verlaat je deze website en gelden de privacyregels van Google. Op onze website kunnen we een selectie van openbare Google-reviews tonen, met de oorspronkelijke tekst, auteursnaam, beoordeling en datum. Eerder via deze website ingestuurde reviews blijven herkenbaar als website-review; bij anoniem ingestuurde reviews tonen we geen naam of plaats. Voor vragen over of verwijdering van een review op onze website kun je ons mailen.</p>
          </article>
          <article>
            <h3>Delen en bewaren</h3>
            <p>We verkopen jouw gegevens niet. We delen ze alleen wanneer dat nodig is voor communicatie, planning, betaling, uitvoering of een wettelijke verplichting. Gegevens worden niet langer bewaard dan nodig, rekening houdend met wettelijke bewaartermijnen.</p>
          </article>
          <article>
            <h3>Cookies en statistieken</h3>
            <p>{business.name} heeft op deze website geen advertentiepixels, marketingcookies of bezoekersstatistieken toegevoegd. Noodzakelijke technische onderdelen van de hosting kunnen wel worden gebruikt om de website veilig te laten werken. Voor noodzakelijke cookies is geen toestemming nodig; daarom tonen we geen cookiepop-up.</p>
          </article>
          <article>
            <h3>Jouw rechten en contact</h3>
            <p>Je kunt vragen welke gegevens we van je hebben en verzoeken om correctie of verwijdering. Mail daarvoor naar <a href={mailHref}>{business.email || "E-mailadres volgt binnenkort"}</a>.</p>
          </article>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
