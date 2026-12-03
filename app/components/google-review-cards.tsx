import ReviewStars from "./review-stars";
import type { GoogleReview } from "../lib/google-reviews";

export default function GoogleReviewCards({ reviews, example = false }: { reviews: GoogleReview[]; example?: boolean }) {
  return <div className={`review-grid google-review-grid${reviews.length === 2 ? " google-review-grid--pair" : ""}`}>{reviews.map(review => <article key={review.id}>
    <div className="review-card-top"><ReviewStars rating={review.rating} /><small>{example ? "VOORBEELD" : "Google-review"}</small></div>
    <blockquote>“{review.text}{review.excerpt ? "…" : ""}”</blockquote>
    <div className="google-review-person"><span aria-hidden="true">{review.name.charAt(0)}</span><p><strong>{review.name}</strong><small>{review.dateLabel}</small></p></div>
    {!example && review.reviewHref && <a className="google-review-photo-link" href={review.reviewHref} target="_blank" rel="noopener noreferrer">Bekijk de volledige review en foto’s op Google <span aria-hidden="true">↗</span></a>}
    {example && <span className="google-review-source">Fictieve tekst · alleen ter illustratie</span>}
  </article>)}</div>;
}
