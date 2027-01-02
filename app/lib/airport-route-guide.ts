import { airportPath } from "./airport-transfers";

type Question = { question: string; answer: string };
type RelatedService = { href: string; label: string; description: string };
type AirportGuide = {
  heading: string;
  questions: Question[];
  related: RelatedService[];
};

// Practical, route-specific answers for travelers using our existing services.
// No new routes, guaranteed times, availability or booking conditions are advertised.
const guides: Record<string, AirportGuide> = {
  santiago: {
    heading: "Travel between Santiago Airport and your city hotel",
    questions: [
      {
        question: "Can I book a private transfer from SCL to my hotel in Providencia or Las Condes?",
        answer: "Yes, these are areas we serve in Santiago. Send the hotel name or address, arrival date and flight details so we can agree on a pickup point and confirm availability. The published one-way Santiago fare is per private vehicle, not per passenger.",
      },
      {
        question: "What should I arrange before my flight lands in Santiago?",
        answer: "Share your flight schedule and accommodation address in advance. We agree on the meeting arrangements before travel; if your flight changes, contact us with the updated details so we can check the revised pickup time.",
      },
      {
        question: "Can I book independent airport transportation and sightseeing during my stay?",
        answer: "Yes. Airport pickup and return transfers are separate from private day tours. Request each service for the dates you need, and we will confirm the arrangements and price.",
      },
    ],
    related: [
      { href: "/private-tours/santiago-city-tour", label: "Private Santiago city tour", description: "Plan sightseeing during your stay separately from the airport ride." },
      { href: "/santiago-to-valparaiso-cruise-port", label: "Santiago hotel to Valparaíso cruise port", description: "Arrange a separate hotel-to-port transfer if your cruise departs from Valparaíso." },
    ],
  },
  valparaiso: {
    heading: "Plan an airport transfer to or from Valparaíso cruise port",
    questions: [
      {
        question: "Can I travel directly from Santiago Airport to Valparaíso cruise port?",
        answer: "Yes, by advance arrangement. Confirm that the cruise documents name Valparaíso rather than San Antonio, and send your ship's boarding window and flight schedule. We will agree on a suitable passenger drop-off point subject to port access rules.",
      },
      {
        question: "Can I book a transfer from Valparaíso to SCL for my flight home?",
        answer: "Yes. Share your flight departure time, pickup address or cruise disembarkation details, number of passengers and luggage. Plan the pickup with sufficient time for road travel, airport check-in and baggage handling.",
      },
      {
        question: "Is airport transport the same as a Valparaíso sightseeing tour?",
        answer: "No. The fixed one-way fare is for a direct private transfer between SCL and Valparaíso. For sightseeing or additional stops, request a separate itinerary and quotation.",
      },
    ],
    related: [
      { href: "/valparaiso-cruise-port-to-santiago", label: "Valparaíso cruise port to a Santiago hotel", description: "Choose this route if you are staying in the city rather than flying directly from SCL." },
      { href: "/private-tours/valparaiso-day-trip", label: "Private Valparaíso day trip from Santiago", description: "Explore the coast with sightseeing and a planned return to Santiago." },
    ],
  },
  "vina-del-mar": {
    heading: "Private transportation between SCL and your Viña del Mar accommodation",
    questions: [
      {
        question: "Can I go straight from Santiago Airport to my hotel in Viña del Mar?",
        answer: "Yes, request a direct private ride for your group. Provide the hotel or apartment address and your flight details. The published fare is for the private vehicle; four passengers and four suitcases are the stated capacity.",
      },
      {
        question: "How do I arrange the return from Viña del Mar to Santiago Airport?",
        answer: "Choose departure to the airport, or request both journeys together. Send your final flight time and coastal pickup address so departure timing and availability can be confirmed in advance.",
      },
      {
        question: "What if my accommodation is in a neighboring coastal town?",
        answer: "Enter the exact destination under Other destinations if it is outside the published Viña del Mar route. We check coverage, pickup arrangements and fare before confirming the booking.",
      },
    ],
    related: [
      { href: "/private-tours/vina-del-mar-day-trip", label: "Private Viña del Mar day tour", description: "A separately arranged sightseeing day from Santiago, not a direct airport transfer." },
      { href: airportPath + "/custom-destination", label: "Private airport transfer to another destination", description: "Request an individual quotation for other coastal or inland addresses." },
    ],
  },
  "custom-destination": {
    heading: "Request a private airport transfer outside the published routes",
    questions: [
      {
        question: "How do I get a quote for a destination outside Santiago, Valparaíso and Viña del Mar?",
        answer: "Provide the city, exact address, travel date, flight schedule and the number of passengers and suitcases. We will check whether the requested route is available and confirm its total fare before booking.",
      },
      {
        question: "What if my itinerary includes several stops?",
        answer: "Describe the route and stops when making your request. Additional destinations and itinerary changes need an individual quotation; the fixed fares for published one-way routes do not automatically apply.",
      },
    ],
    related: [
      { href: "/private-tours/wine-and-custom-tours", label: "Wine country and custom private tours", description: "Request a separate tailored sightseeing itinerary in central Chile." },
      { href: airportPath, label: "Compare published airport transfer routes", description: "View the fixed one-way fares for Santiago, Valparaíso and Viña del Mar." },
    ],
  },
};

export function airportGuide(slug: string): AirportGuide {
  const guide = guides[slug];
  if (!guide) throw new Error("Missing airport route guide: " + slug);
  return guide;
}

export function airportLinkForTour(tourId: string) {
  const routes: Record<string, { href: string; label: string }> = {
    "tour-santiago": { href: airportPath + "/santiago", label: "Private Santiago Airport to hotel transfer" },
    "tour-valparaiso": { href: airportPath + "/valparaiso", label: "Private transfer between Santiago Airport and Valparaíso" },
    "tour-vina-del-mar": { href: airportPath + "/vina-del-mar", label: "Private transfer between Santiago Airport and Viña del Mar" },
    "tour-custom": { href: airportPath, label: "Private Santiago Airport transfers" },
  };
  return routes[tourId] ?? routes["tour-custom"];
}
