import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import {
  airportDestinations, airportDestinationPath, airportRate, airportSource,
  airportBookingMessage, validRoundTripDates,
} from "../app/lib/airport-transfers.ts";
import { whatsappUrl } from "../app/lib/transfer-routes.ts";
import { publicPage, contactEvent } from "../app/lib/analytics.ts";

const example = {
  destination: airportDestinations[0], direction: "arrival", customCity: "",
  arrivalDate: "2027-01-15", arrivalTime: "09:00", arrivalFlight: "LA 603",
  arrivalAddress: "Demo hotel, Santiago", departureDate: "2027-01-20", departureTime: "16:30",
  departureFlight: "AA 912", departureAddress: "Demo pickup address",
  passengers: "2", suitcases: "2", name: "Demo passenger", notes: "",
};

test("approved one-way tariffs are identical in both directions; every round trip is quoted", () => {
  assert.deepEqual(airportDestinations.map(x => x.oneWayUsd), [45, 250, 250, null]);
  for (const destination of airportDestinations) {
    assert.equal(airportRate(destination, "arrival"), airportRate(destination, "departure"));
    assert.equal(airportRate(destination, "round-trip"), "Request a quote");
  }
  assert.equal(airportRate(airportDestinations[3], "arrival"), "Request a quote");
});

test("WhatsApp messages include only the appropriate leg or both, with a quoted return package", () => {
  const arrival = airportBookingMessage(example);
  assert.ok(arrival.includes("USD 45"));
  assert.ok(arrival.includes("LA 603"));
  assert.ok(!arrival.includes("AA 912"));
  const departure = airportBookingMessage({...example, direction:"departure"});
  assert.ok(departure.includes("AA 912"));
  assert.ok(departure.includes("Demo pickup address"));
  assert.ok(!departure.includes("LA 603"));
  const round = airportBookingMessage({...example, direction:"round-trip"});
  assert.ok(round.includes("LA 603") && round.includes("AA 912"));
  assert.ok(round.includes("Request a quote"));
  assert.ok(!round.includes("USD 90"));
  assert.ok(round.includes("not a confirmed booking"));
  const custom = airportBookingMessage({...example, destination:airportDestinations[3], customCity:"Rancagua"});
  assert.ok(custom.includes("Rancagua") && custom.includes("Request a quote"));
});

test("round-trip return must be after arrival", () => {
  assert.equal(validRoundTripDates({...example, direction:"round-trip"}), true);
  assert.equal(validRoundTripDates({...example, direction:"round-trip", departureDate:"2027-01-14"}), false);
  assert.equal(validRoundTripDates({...example, direction:"round-trip", departureDate:example.arrivalDate, departureTime:"08:00"}), false);
  assert.equal(validRoundTripDates({...example, direction:"arrival", departureDate:""}), true);
});

test("new pages are in sitemap and all directions have fixed GA4 sources without personal details", async () => {
  const xml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.ok(xml.includes("<loc>https://santiagovalparaisotransfer.cl/airport-transfers</loc>"));
  for (const destination of airportDestinations) {
    const path = airportDestinationPath(destination);
    assert.ok(xml.includes("<loc>https://santiagovalparaisotransfer.cl"+path+"</loc>"));
    assert.equal(publicPage(path).page_path, path);
    for (const direction of ["arrival","departure","round-trip"]) {
      const source = airportSource(destination, direction);
      const url = new URL(whatsappUrl(airportBookingMessage({...example, direction, destination}),source));
      assert.equal(url.hostname,"wa.me");
      assert.ok(url.searchParams.get("text").includes("Source: website / "+source));
      const data = contactEvent(path,source,url.hostname);
      assert.equal(data.contact_type,"airport_transfer_request");
      assert.equal(data.contact_source,source);
      assert.ok(!JSON.stringify(data).includes("Demo passenger"));
    }
  }
  assert.equal(contactEvent("/airport-transfers","name=private","wa.me"),null);
  assert.equal(publicPage("/airport-transfers/unknown"),null);
});
