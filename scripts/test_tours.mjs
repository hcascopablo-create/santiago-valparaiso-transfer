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

test("detail pages have distinct content, correct paths, and no duplicate sales offers", async () => {
  const { tourDetailPath } = await import("../app/lib/tours.ts");
  const { tourDetail } = await import("../app/lib/tour-details.ts");
  const { readFile } = await import("node:fs/promises");
  const xml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  const pagePaths = privateTours.map(tourDetailPath);
  assert.deepEqual(pagePaths, [
    "/private-tours/santiago-city-tour",
    "/private-tours/valparaiso-day-trip",
    "/private-tours/vina-del-mar-day-trip",
    "/private-tours/wine-and-custom-tours",
  ]);
  assert.equal(new Set(pagePaths).size, 4);
  assert.equal(new Set(privateTours.map(tour => tourDetail(tour).headline)).size, 4);
  for (const tour of privateTours) {
    const detail = tourDetail(tour);
    assert.ok(detail.stops.length >= 3);
    assert.ok(detail.questions.length >= 3);
    assert.ok(detail.references.length);
    assert.ok(xml.includes("<loc>https://santiagovalparaisotransfer.cl" + tourDetailPath(tour) + "</loc>"));
  }
  assert.ok(!tourDetail(privateTours[3]).description.includes("USD"));
});
