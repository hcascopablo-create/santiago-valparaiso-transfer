export type PublishedReview = {
  id: string;
  displayName: string;
  country?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment: string;
};

// Only add feedback from a completed transfer or tour after checking the booking
// and confirming permission to publish. Never store private verification
// details, contact information or booking records in this public data.
export const publishedReviews: PublishedReview[] = [];

export const reviewRoutes = [
  "Santiago to Valparaiso",
  "Valparaiso to Santiago",
  "Santiago private day tour",
  "Valparaiso private day tour",
  "Vina del Mar private day tour",
  "Wine country or custom tour",
  "Other agreed transfer or tour",
] as const;

export type ReviewInput = {
  displayName: string;
  country: string;
  tripDate: string;
  route: string;
  rating: number;
  comment: string;
  confirmedAndConsented: boolean;
};

export function todayLocal(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function singleLine(value: string) {
  return value.trim().replace(/[\r\n\t]+/g, " ");
}

export function buildReviewMessage(input: ReviewInput, today = todayLocal()) {
  const name = singleLine(input.displayName);
  const country = singleLine(input.country);
  const comment = input.comment.trim();
  if (name.length < 1 || name.length > 60 || country.length > 70)
    throw new Error("Please check the name and country fields.");
  const date = new Date(input.tripDate + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.tripDate) || Number.isNaN(date.valueOf()) ||
      date.toISOString().slice(0, 10) !== input.tripDate || input.tripDate > today)
    throw new Error("Choose the date of your completed transfer or tour.");
  if (!reviewRoutes.some((route) => route === input.route))
    throw new Error("Please choose your transfer or tour.");
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5)
    throw new Error("Please choose a rating from 1 to 5.");
  if (comment.length < 5 || comment.length > 800)
    throw new Error("Please write a review between 5 and 800 characters.");
  if (!input.confirmedAndConsented)
    throw new Error("Please confirm that you completed the transfer or tour and agree to publication.");

  return [
    "CUSTOMER REVIEW — Santiago Valparaiso Transfer",
    "",
    "Display name: " + name,
    "Country: " + (country || "Not provided"),
    "Rating: " + input.rating + "/5",
    "Review:",
    comment,
    "",
    "Private verification details (do not publish):",
    "Trip date: " + input.tripDate,
    "Route: " + input.route,
    "",
    "I confirm that I completed this transfer or tour and agree that my display name, country (if provided), rating and review may be published after verification.",
  ].join("\n");
}
