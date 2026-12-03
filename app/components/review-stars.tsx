import StarShape from "./star-shape";

export default function ReviewStars({ rating }: { rating: number }) {
  const value = Math.min(5, Math.max(0, rating));
  return <span className="rating-stars" role="img" aria-label={`${value.toFixed(1).replace(".", ",")} van 5 sterren`}>
    {[1, 2, 3, 4, 5].map((star) => <span className="rating-star-visual" aria-hidden="true" key={star}>
      <StarShape />
      <span className="rating-star-fill" style={{ width: `${Math.min(1, Math.max(0, value - star + 1)) * 100}%` }}><StarShape /></span>
    </span>)}
  </span>;
}
