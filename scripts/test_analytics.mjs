import assert from "node:assert/strict";
import { test } from "node:test";
import { publicPage, contactEvent, referralOrigin, isProduction } from "../app/lib/analytics.ts";

test("only allowlisted public pages are tracked; query data is never passed", () => {
  assert.equal(publicPage("/").page_location, "https://santiagovalparaisotransfer.cl/");
  assert.equal(publicPage("/valparaiso-to-santiago/").page_path, "/valparaiso-to-santiago");
  assert.equal(publicPage("/santiago-to-valparaiso-cruise-port").page_path, "/santiago-to-valparaiso-cruise-port");
  assert.equal(publicPage("/private-tours").page_path, "/private-tours");
  for (const path of ["/review", "/confirmed", "/leave-a-review", "/abc", "/?name=Alice", "/constructor"]) assert.equal(publicPage(path), null);
});
test("only origin is retained from referring URLs", () => {
  assert.equal(referralOrigin("https://chatgpt.com/c/private-id?email=x"), "https://chatgpt.com");
  assert.equal(referralOrigin("https://www.google.com/search?q=private"), "https://www.google.com");
  assert.equal(referralOrigin(""), "");
  assert.equal(referralOrigin("javascript:alert(1)"), "");
});
test("contact events contain only predefined labels and public paths", () => {
  const data = contactEvent("/", "home-booking", "wa.me");
  assert.equal(data.contact_type, "reservation_request");
  assert.equal(data.contact_source, "home-booking");
  assert.equal(contactEvent("/", "home-floating", "wa.me").contact_type, "inquiry");
  assert.equal(contactEvent("/valparaiso-to-santiago", "valparaiso-to-santiago", "wa.me").contact_type, "route_inquiry");
  assert.equal(contactEvent("/santiago-to-valparaiso-cruise-port", "santiago-to-valparaiso-cruise-port", "wa.me").contact_type, "route_inquiry");
  for (const source of ["tour-santiago", "tour-valparaiso", "tour-vina-del-mar", "tour-custom"]) assert.equal(contactEvent("/private-tours", source, "wa.me").contact_type, "tour_inquiry");
  assert.equal(contactEvent("/", "email=secret", "wa.me"), null);
  assert.equal(contactEvent("/", "home-booking", "malicious.example"), null);
  assert.equal(contactEvent("/review", "home-booking", "wa.me"), null);
});
test("Netlify previews and localhost cannot pollute live reporting", () => {
  assert.equal(isProduction("santiagovalparaisotransfer.cl"), true);
  assert.equal(isProduction("www.santiagovalparaisotransfer.cl"), true);
  assert.equal(isProduction("localhost"), false);
  assert.equal(isProduction("svt.netlify.app"), false);
});

test("each detail page is allowlisted and preserves fixed tour inquiry labels", async () => {
  const { privateTours, tourDetailPath } = await import("../app/lib/tours.ts");
  for (const tour of privateTours) {
    const path = tourDetailPath(tour);
    assert.equal(publicPage(path).page_path, path);
    assert.equal(contactEvent(path, tour.id, "wa.me").contact_type, "tour_inquiry");
    assert.equal(contactEvent(path, tour.id, "wa.me").contact_source, tour.id);
    assert.equal(publicPage(path + "?email=private"), null);
  }
  assert.equal(publicPage("/private-tours/unknown"), null);
});

test("travel guide visits and inquiries use a fixed path and source without personal data", () => {
  const path = "/travel-guide/valparaiso-to-santiago";
  assert.equal(publicPage(path).page_path, path);
  assert.equal(contactEvent(path, "valparaiso-travel-guide", "wa.me").contact_type, "route_inquiry");
  assert.equal(contactEvent(path, "valparaiso-travel-guide", "wa.me").contact_source, "valparaiso-travel-guide");
  assert.equal(publicPage(path + "?email=private"), null);
  assert.equal(contactEvent(path, "email=private", "wa.me"), null);
});
