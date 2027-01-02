import type { PrivateTour } from "./tours";

type Detail = {
  headline: string;
  title: string;
  description: string;
  intro: string;
  areas: string[];
  itineraryTitle: string;
  stops: { title: string; text: string }[];
  planning: { title: string; text: string }[];
  questions: { question: string; answer: string }[];
  references: { url: string; label: string }[];
  transferLink?: { href: string; label: string };
};

// Experiences are suggestions, not guaranteed inclusions or fixed schedules.
const details: Record<string, Detail> = {
  "tour-santiago": {
    headline: "Private Santiago city tour",
    title: "Private Santiago City Tour | Full Day USD 380 per Vehicle",
    description: "Explore Santiago with a private driver and guide. Full-day city tour USD 380 per vehicle, up to 4 passengers. Choose your stops and request a tour on WhatsApp.",
    intro: "Make the most of a day in Chile's capital without arranging separate rides between attractions. Explore the historic center, choose scenic stops and enjoy time for a meal or neighborhood walk. Your group can agree on the pace and route in advance.",
    areas: ["Santiago"],
    itineraryTitle: "Ideas for your day in Santiago",
    stops: [
      { title: "Historic Santiago", text: "Start with Plaza de Armas, the cathedral surroundings and the civic district around La Moneda. Choose a walking section to explore the old streets with your guide." },
      { title: "Views and neighborhoods", text: "Consider Cerro Santa Lucía for city views or spend time in a neighborhood such as Lastarria. Tell us if you prefer shorter walks or mostly vehicle-based sightseeing." },
      { title: "A lunch stop and more of the city", text: "Choose a local restaurant, market or another neighborhood to finish your day. Meals and any admission charges are paid separately." },
    ],
    planning: [
      { title: "Pickup and return", text: "Share your Santiago accommodation and preferred pickup and return times before we agree on your full-day itinerary." },
      { title: "Choose your priorities", text: "Tell us if your interests are architecture, city history, photography, shopping or local food. We can discuss realistic stops for your available time." },
    ],
    questions: [
      { question: "Is USD 380 the price for the whole group?", answer: "Yes. The published price is USD 380 for a full-day tour in Santiago in one private vehicle for up to four passengers, with a driver and guide service." },
      { question: "Can we spend more time in one neighborhood?", answer: "Yes, the itinerary is flexible by prior agreement. Share your priorities, preferred pace and any walking limitations when you request the tour." },
      { question: "Can we enter museums or attractions?", answer: "We can discuss them when planning the route. Admission, opening hours and any advance booking requirements must be checked separately; entry tickets are not included." },
      { question: "Is a wine valley visit included in this fare?", answer: "No. The USD 380 fare is for the day in Santiago. Request a separate quote for vineyards or destinations outside the city." },
    ],
    references: [{ url: "https://chile.travel/en/attractions/historic-center/", label: "Santiago historic center — Chile Travel" }],
  },
  "tour-valparaiso": {
    headline: "Private Valparaíso day trip from Santiago",
    title: "Private Valparaíso Day Trip from Santiago | USD 450 Round Trip",
    description: "Private day trip from Santiago to Valparaíso with driver and guide. USD 450 round trip per vehicle, up to 4 passengers. Plan your sightseeing.",
    intro: "Head from Santiago to the Pacific coast for a day of colorful streets, port-city history and viewpoints. Travel with your group in a private vehicle and agree on the sightseeing stops and return time before departure.",
    areas: ["Santiago", "Valparaíso"],
    itineraryTitle: "Ideas for your Valparaíso day trip",
    stops: [
      { title: "Travel from Santiago to the port city", text: "Arrange your pickup in Santiago and discuss a coastal itinerary. Plaza Sotomayor and the surrounding port district are possible places to begin." },
      { title: "Cerro Alegre and Cerro Concepción", text: "Explore hillside streets, murals and heritage architecture. Consider Paseo Yugoslavo or Paseo Gervasoni for bay views; stairs and steep streets may influence your route." },
      { title: "Lunch, viewpoints and the return journey", text: "Allow time for a meal or another agreed stop before returning to Santiago. Ask about any attraction or funicular you would like to include, subject to access and operating conditions." },
    ],
    planning: [
      { title: "Plan the return", text: "Let us know if you have an evening appointment, flight or other time constraint. We will discuss a schedule that accounts for the journey and the available sightseeing time." },
      { title: "Walking and accessibility", text: "Valparaíso has uneven pavements, slopes and stairs. Tell us about your mobility preferences so we can discuss suitable drop-off spots and alternatives." },
    ],
    questions: [
      { question: "Does the USD 450 fare include the return to Santiago?", answer: "Yes. The published fare covers the private Valparaíso day trip from Santiago and back, for up to four passengers in one vehicle, with a driver and guide service." },
      { question: "Can we include Viña del Mar or a winery on the same day?", answer: "Yes, we can discuss a combined itinerary, but the USD 450 Valparaíso fare applies to this destination. Additional or combined destinations require a separate quote." },
      { question: "Are funicular rides and museum tickets included?", answer: "No. Admissions, meals and tastings are separate. Any funicular or museum visit depends on availability and the agreed itinerary." },
      { question: "What if I only need to travel one way?", answer: "A one-way transfer is a different service. Use our private transfer page to discuss a point-to-point ride rather than a day tour." },
      { question: "Can I visit Valparaíso on a day trip from Santiago?", answer: "Yes. Plan for the drive along Ruta 68 in both directions and spend the remaining time exploring the city. An itinerary might include the port district in the morning, lunch and Cerro Alegre or Cerro Concepción before returning to Santiago. It is an example: agree on your pickup, return time and practical stops in advance." },
      { question: "How much would a private Valparaíso tour cost for four travelers?", answer: "The USD 450 round-trip fare is for the private vehicle with driver and guide, up to four passengers. Split between four travelers, that is USD 112.50 each, before separately paid meals, admissions or tastings. Confirm the total and itinerary directly." },
    ],
    references: [
      { url: "https://chile.travel/atractivos/cerro-alegre-y-concepcion/", label: "Cerro Alegre and Cerro Concepción — Chile Travel" },
      { url: "https://chile.travel/destinos/valparaiso/", label: "Valparaíso visitor information — Chile Travel" },
    ],
    transferLink: { href: "/santiago-to-valparaiso", label: "Only need a one-way transfer? View Santiago to Valparaíso transportation" },
  },
  "tour-vina-del-mar": {
    headline: "Private Viña del Mar day trip from Santiago",
    title: "Private Viña del Mar Day Trip from Santiago | USD 450 Round Trip",
    description: "Spend a day on the Pacific coast in Viña del Mar. Private vehicle, driver and guide, USD 450 round trip from Santiago for up to 4 passengers.",
    intro: "Enjoy a coastal day centered on Viña del Mar, with a private drive from Santiago, time by the sea and stops arranged around your preferences. Choose a relaxed pace for seaside walks, photographs or a lunch break before the return.",
    areas: ["Santiago", "Viña del Mar"],
    itineraryTitle: "Ideas for your day by the Pacific",
    stops: [
      { title: "Coastal landmarks", text: "Consider the Flower Clock and the area near Wulff Castle, with a stop for photographs where access and traffic allow." },
      { title: "Beaches and promenades", text: "Choose a walk near Caleta Abarca, the Vergara Pier or another part of the seafront. Weather and access may affect the best stops." },
      { title: "Gardens or a seaside meal", text: "If your schedule allows, discuss Quinta Vergara or a restaurant stop before heading back to Santiago. Admission charges and meals are separate." },
    ],
    planning: [
      { title: "A day at your pace", text: "Tell us whether you prefer viewpoints, an easy walk, gardens or a longer lunch break. We will plan the stops around your interests." },
      { title: "Departure and return", text: "Share your Santiago pickup address and preferred return time. Coastal traffic can vary, so we will agree on a practical itinerary." },
    ],
    questions: [
      { question: "Is this a round trip from Santiago?", answer: "Yes. USD 450 is the published fare for the Viña del Mar day trip from Santiago and back, for one private vehicle carrying up to four passengers with a driver and guide." },
      { question: "Can we add Reñaca or Valparaíso?", answer: "Let us know the additional stops you want. Extra or combined destinations will be quoted according to the agreed itinerary." },
      { question: "Can we visit the gardens or have lunch?", answer: "Yes, by agreement. Any admissions or restaurant meals are paid separately, and attractions are subject to access and opening times." },
      { question: "Can we request a shorter coastal itinerary?", answer: "Share your preferred pace and time constraints. We will discuss the schedule and confirm availability before booking." },
    ],
    references: [
      { url: "https://chile.travel/en/attractions/beaches-of-vina-del-mar/", label: "Viña del Mar beaches and landmarks — Chile Travel" },
      { url: "https://chile.travel/en/attractions/quinta-vergara/", label: "Quinta Vergara — Chile Travel" },
    ],
  },
  "tour-custom": {
    headline: "Private wine tours and custom day trips in Central Chile",
    title: "Private Wine Tours from Santiago | Casablanca, Maipo & Custom Trips",
    description: "Plan a private wine country or custom tour in central Chile with driver and guide for up to 4 passengers. Casablanca, Maipo or other destinations by quotation.",
    intro: "Design a private day around the places you want to visit, from the vineyards of Casablanca or Maipo to towns and other destinations in central Chile. Tell us your date, pickup location, interests and preferred stops so we can prepare an itinerary and quote.",
    areas: ["Central Chile", "Casablanca Valley", "Maipo Valley"],
    itineraryTitle: "Choose the experience that suits you",
    stops: [
      { title: "Casablanca Valley", text: "Consider wine estates in a region associated with cool-climate varieties such as Sauvignon Blanc and Chardonnay. Let us know which vineyards or tasting styles you are interested in." },
      { title: "Maipo Valley", text: "Explore a wine region with a long tradition of red wines including Cabernet Sauvignon. Discuss the estates you would like to visit and the time available." },
      { title: "Your own custom route", text: "Prefer a town, a cultural stop or a combination of destinations? Share your list of places and we will discuss a suitable private itinerary and separate quote." },
    ],
    planning: [
      { title: "Tell us your vineyard preferences", text: "Provide any estates you already have in mind, preferred tasting times, lunch plans and group size. Confirm winery appointments and visitor requirements before travel." },
      { title: "Get a personalized quote", text: "The fare depends on destination, itinerary and timing. Driver and guide service are included in the agreed private vehicle quote; tastings, winery tours, meals and admission charges are separate." },
    ],
    questions: [
      { question: "How much does a private wine tour cost?", answer: "Wine tours and custom day trips are priced by quotation. Send your requested route, date, pickup location and passenger count. We will confirm the total fare before booking." },
      { question: "Are wine tastings and winery admission included?", answer: "No. The private vehicle, driver and guide service are included in the agreed quote. Tastings, winery tours, admissions and meals are paid separately." },
      { question: "Can I combine wine country with Valparaíso or Viña del Mar?", answer: "Ask about a combined route. The published city-specific fares do not automatically cover combined or additional destinations. We will quote the itinerary separately." },
      { question: "Can I request a tour that does not involve wine?", answer: "Yes. Tell us where you want to go in central Chile, your interests and your required return time. We will discuss whether the itinerary is practical and available." },
    ],
    references: [
      { url: "https://chile.travel/en/attractions/casablanca-valley/", label: "Casablanca Valley — Chile Travel" },
      { url: "https://chile.travel/en/attractions/maipo-valley/", label: "Maipo Valley — Chile Travel" },
    ],
  },
};

export function tourDetail(tour: PrivateTour): Detail {
  const detail = details[tour.id];
  if (!detail) throw new Error("Tour details missing: " + tour.id);
  return detail;
}
