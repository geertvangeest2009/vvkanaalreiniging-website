import { Arrow } from "./icons";
import { googleWriteReviewHref } from "../lib/google-reviews";

export default function GoogleReviewInvite() {
  return <section className="google-review-invite section" id="review-schrijven">
    <div><p className="eyebrow"><span /> Deel jouw ervaring</p><h2>Bij je langs geweest?<br /><em>Vertel het op Google.</em></h2><p>Hoe heb jij de reiniging ervaren? Met een eerlijke review help je andere klanten bij hun keuze.</p></div>
    <div className="google-review-link-card">
      <span className="google-review-wordmark">Google Reviews</span>
      <h3>Jouw ervaring telt.</h3>
      <p>Deel je ervaring met onze service en het resultaat van de reiniging.</p>
      <a className="button button-primary" href={googleWriteReviewHref} target="_blank" rel="noopener noreferrer">Schrijf een Google-review <Arrow /></a>
    </div>
  </section>;
}
