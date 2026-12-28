export type PrivateTour = {
  id: string;
  slug: string;
  name: string;
  location: string;
  rateUsd: number | null;
  ratePeriod: string;
  description: string;
  ideas: string[];
};

export const tourPath = "/private-tours";
export const tourCapacity = 4;
export const tourRateBasis = "Per private vehicle · up to " + tourCapacity + " passengers";
export const tourIncludes = "Private vehicle, driver and guide service";
export const tourExcludes = "Admissions, meals and tastings are not included.";

export const privateTours: PrivateTour[] = [
  {
    id: "tour-santiago",
    slug: "santiago-city-tour",
    name: "Santiago Private Day Tour",
    location: "Santiago, Chile",
    rateUsd: 380,
    ratePeriod: "Full day in Santiago",
    description: "Spend a day exploring Chile's capital with private transportation and an itinerary arranged around your group's interests.",
    ideas: ["Historic city center and La Moneda", "Local neighborhoods, markets and parks", "City viewpoints and time for lunch"],
  },
  {
    id: "tour-valparaiso",
    slug: "valparaiso-day-trip",
    name: "Valparaíso Private Day Tour",
    location: "Santiago to Valparaíso & return",
    rateUsd: 450,
    ratePeriod: "Round trip from Santiago",
    description: "Travel from Santiago to the coast, spend time exploring Valparaíso, then return to Santiago on an agreed schedule.",
    ideas: ["Colorful hillside neighborhoods", "Historic streets and coastal viewpoints", "Time for stops arranged with your driver"],
  },
  {
    id: "tour-vina-del-mar",
    slug: "vina-del-mar-day-trip",
    name: "Viña del Mar Private Day Tour",
    location: "Santiago to Viña del Mar & return",
    rateUsd: 450,
    ratePeriod: "Round trip from Santiago",
    description: "Enjoy a private day trip from Santiago to Viña del Mar, with time to explore the coastal city and return to Santiago.",
    ideas: ["Seafront and beaches", "City landmarks and gardens", "A flexible lunch or sightseeing stop"],
  },
  {
    id: "tour-custom",
    slug: "wine-and-custom-tours",
    name: "Wine Country & Custom Tours",
    location: "Central Chile",
    rateUsd: null,
    ratePeriod: "Price by quotation",
    description: "Tell us where you would like to go. We can discuss a tailored day trip to vineyards, other cities or destinations in central Chile.",
    ideas: ["Vineyards in the Casablanca or Maipo valleys", "Other towns and destinations in central Chile", "Multi-stop itineraries and special interests"],
  },
];

export function tourDetailPath(tour: PrivateTour) {
  return tourPath + "/" + tour.slug;
}

export function tourRate(tour: PrivateTour) {
  return tour.rateUsd === null ? "Request a quote" : "USD " + tour.rateUsd;
}

export function tourMessage(tour: PrivateTour) {
  return [
    "Hello! I would like to ask about a private tour in Chile.",
    "Tour: " + tour.name,
    "Published rate: " + tourRate(tour) + " — " + tour.ratePeriod,
    tourRateBasis,
    "Includes: " + tourIncludes,
    tourExcludes,
    "",
    "Date: ",
    "Hotel / pickup address: ",
    "Number of passengers: ",
    "Preferred pickup time: ",
    "Places we would like to visit: ",
    "",
    "Please confirm availability, the itinerary and the total fare.",
  ].join("\n");
}
