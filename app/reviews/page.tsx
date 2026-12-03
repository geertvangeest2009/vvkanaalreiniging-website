import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import PageHero from "../components/page-hero";
import GoogleReviewInvite from "../components/google-review-invite";
import GoogleReviewCards from "../components/google-review-cards";
import { googleProfileHref, googleWriteReviewHref, selectedGoogleReviews } from "../lib/google-reviews";

export const metadata: Metadata = {
  alternates: { canonical: "/reviews" },
  title: "Reviews",
  description: "Lees klantervaringen en deel jouw ervaring met VVkanaalreiniging.",
};

export default function ReviewsPage() {
  return (
    <main id="main-content">
      <SiteHeader />
      <PageHero eyebrow="Klantervaringen" title={<>Goed werk.<br /><em>Uit eerste hand.</em></>} text="Lees ervaringen van klanten. Zelf een reiniging laten uitvoeren? Schrijf jouw review rechtstreeks op Google." actionLabel="Review plaatsen via Google" actionHref={googleWriteReviewHref} />
      {selectedGoogleReviews.length > 0 && <section className="section google-reviews-section"><div className="google-reviews-intro"><div><p className="eyebrow"><span /> Google Reviews</p><h2>Ervaringen van klanten.</h2></div><p>Bekijk alle beoordelingen op <a className="text-link dark" href={googleProfileHref} target="_blank" rel="noopener noreferrer">ons Google-profiel →</a>.</p></div><GoogleReviewCards reviews={selectedGoogleReviews} /></section>}
      <GoogleReviewInvite />
      <SiteFooter />
    </main>
  );
}
