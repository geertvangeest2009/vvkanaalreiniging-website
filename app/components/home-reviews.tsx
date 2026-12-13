import { Arrow } from "./icons";
import ReviewStars from "./review-stars";
import { googleWriteReviewHref, selectedGoogleReviews } from "../lib/google-reviews";

export default function HomeReviews() {
  const review = selectedGoogleReviews.find(r => r.rating >= 4) ?? selectedGoogleReviews[0];
  return <section className="home-reviews section">
    <div className="home-reviews-heading"><p className="eyebrow"><span /> Klantervaringen</p><h2>Goed werk.<br /><em>Uit eerste hand.</em></h2><p>Lees klantervaringen of deel jouw ervaring met onze reiniging op Google.</p><a className="text-link dark" href="/reviews">Alle reviews bekijken <Arrow /></a></div>
    {review ? <article className="home-review-card"><ReviewStars rating={review.rating} /><blockquote>“{review.text}”</blockquote><div className="home-review-person"><span aria-hidden="true">{review.name.slice(0, 1).toUpperCase()}</span><p><strong>{review.name}</strong><small>Google-review</small></p></div></article> : <div className="home-review-card home-review-empty"><span className="review-outline-mark" aria-hidden="true">“</span><h3>Jouw ervaring helpt anderen.</h3><p>Heeft VVkanaalreiniging bij je gewerkt? Vertel ons hoe je het hebt ervaren.</p><a className="button button-primary" href={googleWriteReviewHref} target="_blank" rel="noopener noreferrer">Schrijf een Google-review <Arrow /></a></div>}
  </section>;
}
