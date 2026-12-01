export interface PatientReview {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** ISO publication date from the source, or null when only relative age is available. */
  date: string | null;
  sourceUrl: string;
  isExcerpt?: boolean;
}

export interface LivePatientReview extends PatientReview {
  authorUrl: string | null;
  avatarUrl: string | null;
  languageCode: string | null;
}

export interface GoogleReviewsResponse {
  reviews: LivePatientReview[];
  attributions: { name: string; uri: string | null }[];
  aggregate?: { rating: number; count: number };
}

// Manually checked on the practice's Google Maps listing on September 22, 2026.
// Google exposed relative ages, not exact dates; do not invent publication dates.
// Source links, observed ages, and API handoff notes: docs/round3-review.md.
// December 1, 2026: the two excerpts naming former team members were retired from this fallback list.
export const patientReviews: PatientReview[] = [
  {
    name: "Jessica Bird",
    rating: 5,
    text: "Everyone I meet was so friendly and kind, the facility itself was so clean and up to date.",
    date: null,
    sourceUrl: "https://maps.app.goo.gl/E1kuJpkx7Ys7wuhQ6",
    isExcerpt: true,
  },
  {
    name: "Agathe Web",
    rating: 5,
    text: "She is attentive and explains everything she’s doing, taking the time to make sure you feel calm and confident.",
    date: null,
    sourceUrl: "https://maps.app.goo.gl/Px9G7hLqB65ztQLg7",
    isExcerpt: true,
  },
];
