import assert from "node:assert/strict";
import { test } from "node:test";
import { buildReviewMessage, publishedReviews } from "../app/lib/reviews.ts";
import { whatsappUrl } from "../app/lib/transfer-routes.ts";

const example = {
  displayName: "Test guest",
  country: "Example",
  tripDate: "2026-12-24",
  route: "Santiago to Valparaiso",
  rating: 2,
  comment: "Test feedback, not a real review.",
  confirmedAndConsented: true,
};
const now = "2026-12-28";
test("all genuine ratings can be submitted with explicit consent and private verification fields", () => {
  for (const rating of [1, 2, 3, 4, 5]) {
    const msg = buildReviewMessage({ ...example, rating }, now);
    assert.ok(msg.includes("Rating: " + rating + "/5"));
    assert.ok(msg.includes("Private verification details (do not publish)"));
    assert.ok(msg.includes("I confirm that I completed"));
    const url = new URL(whatsappUrl(msg, "customer-review"));
    assert.equal(url.hostname, "wa.me");
    assert.ok(url.searchParams.get("text").includes("CUSTOMER REVIEW"));
  }
});
test("invalid or unconsented reviews are rejected", () => {
  for (const edit of [
    { confirmedAndConsented: false }, { rating: 0 }, { rating: 6 },
    { tripDate: "2027-01-01" }, { tripDate: "2026-02-30" },
    { displayName: " " }, { route: "unknown" }, { comment: " hi " },
  ]) assert.throws(() => buildReviewMessage({ ...example, ...edit }, now));
});
test("public reviews do not contain private verification fields", () => {
  for (const review of publishedReviews) {
    assert.ok(review.rating >= 1 && review.rating <= 5);
    assert.ok(review.displayName && review.comment);
    assert.ok(!Object.hasOwn(review, "tripDate") && !Object.hasOwn(review, "phone"));
  }
});
