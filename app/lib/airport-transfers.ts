export const airportPath = "/airport-transfers";
export const airportName = "Santiago International Airport (SCL)";
export const airportCapacity = 4;
export const airportLuggage = 4;
export type AirportDirection = "arrival" | "departure" | "round-trip";
export type AirportDestination = {
  slug: string;
  city: string;
  title: string;
  headline: string;
  description: string;
  intro: string;
  oneWayUsd: number | null;
  places: string[];
  planning: string;
};

export const airportDestinations: AirportDestination[] = [
  {
    slug: "santiago",
    city: "Santiago",
    title: "Santiago Airport to Santiago Hotel Private Transfer | USD 45",
    headline: "Private transfers between Santiago Airport and Santiago",
    description: "Pre-book a private transfer between Santiago International Airport (SCL) and your Santiago hotel or accommodation. USD 45 one way per vehicle, up to 4 passengers; round-trip quote available.",
    intro: "Start your stay in Santiago with a private ride to your hotel or Airbnb, or arrange your return to SCL when you are ready to fly home. Reserve either leg separately or request both at once.",
    oneWayUsd: 45,
    places: ["Hotels and accommodation in Santiago", "Providencia, Las Condes and other agreed city addresses", "Return transfer from your accommodation to SCL"],
    planning: "Share your accommodation address and flight details. For the return journey, we will agree on a pickup time that allows for travel, airport check-in and baggage handling.",
  },
  {
    slug: "valparaiso",
    city: "Valparaíso",
    title: "Santiago Airport to Valparaiso Private Transfer | USD 250",
    headline: "Private transfers between Santiago Airport and Valparaíso",
    description: "Travel privately between Santiago International Airport (SCL) and Valparaíso, Chile. USD 250 one way per private vehicle, up to 4 passengers. Request a round-trip quote.",
    intro: "Flying into Chile and heading straight to the coast? Arrange a private airport transfer to your hotel or agreed passenger meeting point in Valparaíso. Travellers returning to SCL can book the opposite direction or request both legs.",
    oneWayUsd: 250,
    places: ["Valparaíso hotels and accommodation", "Agreed cruise passenger meeting or drop-off point", "Return to SCL from Valparaíso"],
    planning: "If you are connecting with a cruise, share the ship, date and check-in window with us. Confirm the passenger access point and allow sufficient travel time for your next departure.",
  },
  {
    slug: "vina-del-mar",
    city: "Viña del Mar",
    title: "Santiago Airport to Vina del Mar Private Transfer | USD 250",
    headline: "Private transfers between Santiago Airport and Viña del Mar",
    description: "Book a private transfer between Santiago International Airport (SCL) and Viña del Mar. USD 250 one way per vehicle for up to 4 passengers. Ask for a special round-trip quote.",
    intro: "Make the journey between Santiago's international airport and Viña del Mar in a vehicle reserved for your group. Arrange the arrival, the departure or both when planning your coastal holiday.",
    oneWayUsd: 250,
    places: ["Viña del Mar hotels and holiday accommodation", "Agreed residential or other meeting addresses", "Return to SCL from your coastal accommodation"],
    planning: "Send your accommodation address, arrival flight and return flight if known. We will confirm the pickup arrangements and the total fare before your trip.",
  },
  {
    slug: "custom-destination",
    city: "Other destinations",
    title: "Santiago Airport Private Transfer to Other Cities | Request a Quote",
    headline: "Private airport transfers to other destinations in Chile",
    description: "Request a tailored private transfer from Santiago International Airport (SCL) to another city in Chile, or back to the airport. Share your itinerary for an individual quote.",
    intro: "Staying somewhere beyond Santiago, Valparaíso or Viña del Mar? Tell us the city, accommodation, dates and luggage requirements. We will check the route, availability and price for your requested journey.",
    oneWayUsd: null,
    places: ["Other cities and towns in Chile, by agreement", "An accommodation or agreed address", "One-way journeys and separately quoted round trips"],
    planning: "Custom destinations are always subject to availability and an individual quotation. Tell us the exact destination and whether you need the return leg so we can plan an appropriate itinerary.",
  },
];

export function airportDestinationPath(destination: AirportDestination) {
  return airportPath + "/" + destination.slug;
}

export function airportRate(destination: AirportDestination, direction: AirportDirection) {
  return direction === "round-trip" || destination.oneWayUsd === null
    ? "Request a quote"
    : `USD ${destination.oneWayUsd}`;
}

export const airportDirectionLabels: Record<AirportDirection, string> = {
  arrival: "Airport pickup — arrival",
  departure: "Hotel / accommodation to airport — departure",
  "round-trip": "Round trip — arrival and return to airport",
};

export function airportSource(destination: AirportDestination, direction: AirportDirection) {
  return `airport-${destination.slug}-${direction}`;
}

export type AirportTrip = {
  destination: AirportDestination;
  direction: AirportDirection;
  customCity: string;
  arrivalDate: string;
  arrivalTime: string;
  arrivalFlight: string;
  arrivalAddress: string;
  departureDate: string;
  departureTime: string;
  departureFlight: string;
  departureAddress: string;
  passengers: string;
  suitcases: string;
  name: string;
  notes: string;
};

export function airportBookingMessage(trip: AirportTrip) {
  const city = trip.destination.slug === "custom-destination" ? trip.customCity.trim() : trip.destination.city;
  const lines = [
    "NEW AIRPORT TRANSFER REQUEST",
    "Airport: " + airportName,
    "Destination city: " + city,
    "Service: " + airportDirectionLabels[trip.direction],
    "Published fare: " + airportRate(trip.destination, trip.direction) + " (private vehicle, up to 4 passengers)",
  ];
  if (trip.direction !== "departure") {
    lines.push("", "ARRIVAL / AIRPORT PICKUP", "Flight arrival date: " + trip.arrivalDate, "Flight arrival time (Chile): " + trip.arrivalTime, "Arrival flight: " + (trip.arrivalFlight.trim() || "Not known yet"), "Drop-off address / accommodation: " + trip.arrivalAddress.trim());
  }
  if (trip.direction !== "arrival") {
    lines.push("", "DEPARTURE / RETURN TO AIRPORT", "Departure flight date: " + trip.departureDate, "Flight departure time (Chile): " + trip.departureTime, "Departure flight: " + (trip.departureFlight.trim() || "Not known yet"), "Pickup address / accommodation: " + trip.departureAddress.trim());
  }
  lines.push("", "Passengers: " + trip.passengers, "Suitcases: " + trip.suitcases, "Name: " + trip.name.trim());
  if (trip.notes.trim()) lines.push("Other requirements: " + trip.notes.trim());
  lines.push("", "Please confirm availability, meeting point, pickup time and total fare. I understand this is a request, not a confirmed booking.");
  return lines.join("\n");
}

export function validRoundTripDates(trip: Pick<AirportTrip, "direction" | "arrivalDate" | "arrivalTime" | "departureDate" | "departureTime">) {
  return trip.direction !== "round-trip" || `${trip.departureDate}T${trip.departureTime}` > `${trip.arrivalDate}T${trip.arrivalTime}`;
}
