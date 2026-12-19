import data from "./google-reviews.json";

export const googleProfileHref = "https://share.google/mL2O68dHOuw3MmllA";
// Exact link supplied by the owner from Google's “Review vragen”.
export const googleWriteReviewHref = "https://g.page/r/Ce5zXPPmuqiaEBM/review";

export type GoogleReview = {
  id: string;
  name: string;
  rating: number;
  text: string;
  dateLabel: string;
  excerpt?: boolean;
  reviewHref?: string;
  publishedAt?: string;
  hidden?: boolean;
};

// Echte Google-reviews uit google-reviews.json. Dat bestand wordt dagelijks automatisch
// bijgewerkt door scripts/update-google-reviews.mjs (GitHub Action). Nooit demo-data toevoegen.
export const selectedGoogleReviews: GoogleReview[] = (data.reviews as GoogleReview[]).filter(review => !review.hidden && review.text.trim() !== "");
