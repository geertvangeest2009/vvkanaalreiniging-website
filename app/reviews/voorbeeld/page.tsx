import type { Metadata } from "next";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import PageHero from "../../components/page-hero";
import GoogleReviewCards from "../../components/google-review-cards";
import { googleWriteReviewHref } from "../../lib/google-reviews";
import GoogleReviewInvite from "../../components/google-review-invite";

export const metadata: Metadata = { title: "Voorbeeld reviewpagina", robots: { index: false, follow: false } };

const examples = [
  { id: "demo-1", name: "Voorbeeldklant A", rating: 5, text: "Duidelijke afspraak gemaakt en alles netjes achtergelaten. De ventilatiebox, kanalen en ventielen zijn gereinigd.", dateLabel: "Voorbeeld van een reviewkaart" },
  { id: "demo-2", name: "Voorbeeldklant B", rating: 4, text: "Prettig contact en vooraf duidelijk wat er bij het pakket hoort. Ook fijn dat we uitleg kregen over het onderhoud.", dateLabel: "Voorbeeld van een reviewkaart" },
  { id: "demo-3", name: "Voorbeeldklant C", rating: 5, text: "Netjes gewerkt en de werkzaamheden goed uitgelegd. Het was makkelijk om een afspraak te maken.", dateLabel: "Voorbeeld van een reviewkaart" },
];

export default function ReviewExamplePage() {
  return <main id="main-content"><SiteHeader />
    <aside className="review-example-notice"><strong>Voorbeeldweergave</strong><span>Alle reviews hieronder zijn fictief. Dit zijn geen echte klantervaringen of Google-beoordelingen.</span><a href="/reviews">Naar de echte reviewpagina →</a></aside>
    <PageHero eyebrow="Voorbeeld · klantervaringen" title={<>Goed werk.<br /><em>Uit eerste hand.</em></>} text="Zo kunnen echte Google-reviews straks op de website worden getoond. De teksten hieronder laten alleen het ontwerp zien." actionLabel="Schrijf een Google-review" actionHref={googleWriteReviewHref} />
    <section className="section google-reviews-section"><div className="google-reviews-intro"><div><p className="eyebrow"><span /> Voorbeeld van de vormgeving</p><h2>Ervaringen van klanten.</h2></div><p>Een selectie van reviewkaarten, met sterren, naam en bron. Geen verzonnen gemiddelde score.</p></div><GoogleReviewCards reviews={examples} example /></section>
    <GoogleReviewInvite /><SiteFooter />
  </main>;
}
