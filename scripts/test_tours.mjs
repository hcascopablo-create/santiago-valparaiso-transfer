import assert from "node:assert/strict";
import { test } from "node:test";
import { privateTours, tourRate, tourMessage, tourCapacity, tourRateBasis, tourIncludes, tourExcludes } from "../app/lib/tours.ts";
import { whatsappUrl, transferFareUsd } from "../app/lib/transfer-routes.ts";
test("tour prices are distinct from the one-way transfer fare", () => {
  assert.equal(transferFareUsd, 250);
  assert.equal(tourCapacity, 4);
  assert.ok(tourRateBasis.includes("Per private vehicle"));
  assert.ok(tourIncludes.includes("guide"));
  assert.ok(tourExcludes.includes("tastings"));
  assert.deepEqual(privateTours.map(t => t.rateUsd), [380, 450, 450, null]);
  assert.equal(privateTours[1].ratePeriod, "Round trip from Santiago");
  assert.equal(privateTours[2].ratePeriod, "Round trip from Santiago");
  assert.equal(tourRate(privateTours[3]), "Request a quote");
});
test("each tour can be requested with a fixed WhatsApp source and a separate quote for custom tours", () => {
  for (const tour of privateTours) {
    const url = new URL(whatsappUrl(tourMessage(tour), tour.id));
    assert.equal(url.hostname, "wa.me");
    const message = url.searchParams.get("text");
    assert.ok(message.includes(tour.name));
    assert.ok(message.includes(tourRate(tour)));
    assert.ok(message.includes(tourIncludes));
    assert.ok(message.includes(tourExcludes));
    assert.ok(message.includes("Source: website / " + tour.id));
  }
});
