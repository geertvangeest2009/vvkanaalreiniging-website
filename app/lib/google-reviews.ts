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
};

// Add only real, accurately transcribed Google reviews here. Never include demo data.
export const selectedGoogleReviews: GoogleReview[] = [
  {
    id: "google-kees-vreugdenhil",
    name: "Kees Vreugdenhil",
    rating: 5,
    text: "Goede service , binnen anderhalf uur klaar, heerlijke schone lucht in huis , geen rotzooi achtergelaten dus zeer tevreden",
    dateLabel: "november 2026",
  },
  {
    id: "google-henk-van-de",
    name: "Henk Van De",
    rating: 4,
    text: "De lucht kanalen zijn grondig gereinigd inc de itobox, het systeem werkt weer als vanouds.\nJongens werken schoon en netjes! de prijsverhouding is goed.",
    dateLabel: "november 2026",
    excerpt: true,
  },
  {
    id: "google-mike-orizand",
    reviewHref: "https://maps.app.goo.gl/H7jRFctJXD4jCmoQ8",
    name: "Mike Orizand",
    rating: 5,
    text: "Erg fijn dat Sil en collega alle mechanische ventilatiekanalen hebben schoongemaakt. Het was hard nodig. Ze werken snel en laten alles keurig schoon achter. Ik ben er erg blij mee. Bedankt! Dit zijn wat foto's van voor en na de behandeling.",
    dateLabel: "november 2026",
  },
  {
    id: "google-michel-bol",
    name: "Michel Bol",
    rating: 5,
    text: "2 jonge gasten die goed werk leveren. Ze weten wat ze doen en stralen goede energie uit. Resultaten lieten ze na afloop zien, was een flink verschil van voor en na dat zij waren geweest",
    dateLabel: "november 2026",
  },
  {
    id: "google-miranda-hendriks",
    name: "Miranda Hendriks",
    rating: 5,
    text: "Topgasten! Vriendelijk en deskundig. Hebben ons geholpen met een ventilatiekap die al jaren aan vervanging toe was, maar wat onszelf niet lukte.",
    dateLabel: "november 2026",
  },
  {
    id: "google-annemarie-van-geest",
    name: "annemarie van geest",
    rating: 5,
    text: "Top geregeld! Kwamen op de afgesproken tijd en werken netjes!",
    dateLabel: "november 2026",
  },
];
