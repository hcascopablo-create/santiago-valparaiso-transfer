import type { Metadata } from "next";

export const siteUrl = "https://santiagovalparaisotransfer.cl";
export const company = "Santiago Valparaiso Transfer";
export const whatsappNumber = "56932360009";

// Published fare per vehicle for the Santiago–Valparaíso routes.
export const transferFareUsd = 250;
export const transferFareLabel = `USD ${transferFareUsd}`;

export type TransferRoute = {
  slug: string;
  label: string;
  title: string;
  headline: string;
  description: string;
  intro: string;
  steps: { title: string; text: string }[];
  questions: { question: string; answer: string }[];
  message: string;
  planningReference?: { url: string; label: string };
};

export const routes: TransferRoute[] = [
  {
    slug: "valparaiso-cruise-port-to-santiago",
    label: "Valparaiso cruise port to Santiago",
    title: `Valparaiso Cruise Port to Santiago Private Transfer | ${transferFareLabel}`,
    headline: "Private transfer from Valparaíso cruise port to Santiago",
    description: `Arrange a private transfer after your cruise in Valparaiso to your accommodation in Santiago, Chile. ${transferFareLabel} per vehicle, up to 4 passengers. Request your pickup on WhatsApp.`,
    intro: "Disembarking in Valparaíso and heading to Santiago? Arrange your private vehicle in advance so you can travel directly to your hotel or other agreed destination without arranging transport on arrival. Confirm your meeting point and pickup time with us before your cruise arrives.",
    steps: [
      { title: "Share your cruise details", text: "Send your ship name, arrival date and estimated disembarkation time. We will confirm the pickup arrangements and availability with you." },
      { title: "Agree on a meeting point", text: "Tell us where you expect to leave the cruise terminal. The exact agreed pickup point will depend on the port's access rules and your disembarkation arrangements." },
      { title: "Travel to your accommodation", text: "Provide your hotel or destination address in Santiago beforehand. Your private transfer is reserved for your group." },
    ],
    questions: [
      { question: "What does a private cruise transfer cost?", answer: `Our published Santiago–Valparaíso transfer fare is ${transferFareLabel} per vehicle for up to four passengers. Confirm your specific pickup and destination when requesting availability.` },
      { question: "What if my ship arrives late?", answer: "Contact us on WhatsApp if your schedule changes so we can discuss a revised pickup time. Changes depend on availability and should be confirmed with us." },
      { question: "Can I bring my cruise luggage?", answer: "The vehicle accommodates up to four passengers and four suitcases. Please mention oversized luggage or special requirements before booking." },
      { question: "Is my transfer confirmed immediately?", answer: "No. Send your request on WhatsApp, and we will confirm the pickup details, price and availability before you travel." },
    ],
    message: "Hello! I am arriving by cruise ship in Valparaiso and would like to arrange a private transfer to Santiago. My ship, arrival date, pickup time, number of passengers and luggage are: ",
  },
  {
    slug: "santiago-to-valparaiso",
    label: "Santiago to Valparaiso private transfer",
    title: `Santiago to Valparaiso Private Transfer | ${transferFareLabel} Per Vehicle`,
    headline: "Private transfer from Santiago to Valparaíso",
    description: `Book a private door-to-door ride from your Santiago hotel or Airbnb to Valparaiso, Chile. ${transferFareLabel} per vehicle, up to 4 passengers and 4 suitcases. Contact us on WhatsApp.`,
    intro: "Travel from your hotel or Airbnb in Santiago to Valparaíso in a private vehicle reserved for your group. Arrange your departure time and destination in advance rather than managing luggage on shared transportation.",
    steps: [
      { title: "Choose your pickup address", text: "Send us the name and address of your hotel or accommodation in Santiago, along with your preferred departure date and time." },
      { title: "Tell us your destination", text: "Let us know where in Valparaíso you are staying or whether you are heading to the cruise terminal. For cruise departures, include the boarding time and ship name." },
      { title: "Confirm the booking", text: "We will coordinate the details and availability by WhatsApp before your travel date." },
    ],
    questions: [
      { question: "Is the price per person or per vehicle?", answer: `The published fare is ${transferFareLabel} per vehicle for this route, not per passenger. The vehicle is reserved for your group of up to four people.` },
      { question: "Can I travel with luggage?", answer: "Yes, the published capacity is four passengers and four suitcases. Let us know in advance if you have special or oversized items." },
      { question: "Can I choose the pickup time?", answer: "The service accepts advance reservation requests 24/7. We confirm your requested departure time based on availability." },
      { question: "Can I travel from my hotel to a cruise departure?", answer: "Tell us your ship name and boarding schedule so we can agree on the destination, time and pickup details for your trip to Valparaíso." },
    ],
    message: "Hello! I would like to reserve a private transfer from my accommodation in Santiago to Valparaiso. My date, pickup address, time, destination, passengers and luggage are: ",
  },
  {
    slug: "valparaiso-to-santiago",
    label: "Valparaiso to Santiago private transfer",
    title: `Valparaiso to Santiago Private Transfer | ${transferFareLabel} Per Vehicle`,
    headline: "Private transfer from Valparaíso to Santiago",
    description: `Private door-to-door transportation from Valparaiso to Santiago, Chile. Fixed ${transferFareLabel} per vehicle for up to 4 passengers. Request availability via WhatsApp.`,
    intro: "Leaving Valparaíso after your stay on the coast? Reserve a private transfer to Santiago, whether you are continuing your holiday or returning to the city. You can arrange your preferred pickup address, departure time and Santiago destination directly with us.",
    steps: [
      { title: "Send your Valparaíso pickup address", text: "Provide the name and address of your hotel or accommodation and your travel date. If the property has restricted vehicle access, please tell us in advance." },
      { title: "Plan your arrival", text: "Let us know your Santiago destination and any important time requirements. We can agree on a pickup time before confirming your booking." },
      { title: "Reserve through WhatsApp", text: "Send the number of passengers and suitcases so we can confirm your private vehicle and pickup arrangements." },
    ],
    questions: [
      { question: "How much is a private transfer from Valparaíso to Santiago?", answer: `The published price is ${transferFareLabel} per vehicle, for up to four passengers and four suitcases.` },
      { question: "Will I share the vehicle with other travelers?", answer: "No. This is a private transfer reserved for your group." },
      { question: "Can I book if I am not staying at a hotel?", answer: "Yes, provide the requested pickup address and we will confirm a suitable meeting point and destination." },
      { question: "Is this service available for cruise passengers?", answer: "Yes, see our cruise port transfer page for the information to send us about your ship and disembarkation arrangements." },
    ],
    message: "Hello! I would like to arrange a private transfer from Valparaiso to Santiago. My pickup address, date, time, Santiago destination, passengers and luggage are: ",
  },
  {
    slug: "santiago-to-valparaiso-cruise-port",
    label: "Santiago hotel to Valparaiso cruise port",
    title: `Santiago Hotel to Valparaiso Cruise Port Transfer | ${transferFareLabel}`,
    headline: "Private transfer from your Santiago hotel to Valparaíso cruise port",
    description: `Joining a cruise in Valparaiso, Chile? Pre-book a private ride from your Santiago accommodation to the agreed cruise passenger drop-off point. ${transferFareLabel} per vehicle.`,
    intro: "Starting your cruise in Valparaíso? Arrange a private transfer from your hotel or Airbnb in Santiago before embarkation day. Tell us your ship, your boarding window and your luggage so we can agree on a pickup time and passenger drop-off point with you.",
    steps: [
      { title: "Check your cruise documents", text: "Verify that your departure port is Valparaíso, Chile. Some itineraries and booking websites use Santiago in the port name. Valparaíso and San Antonio are different ports; check the terminal and passenger access instructions issued by your cruise line." },
      { title: "Plan your hotel pickup", text: "Send your accommodation address, cruise ship, embarkation date and latest recommended check-in time. Allow extra time for road traffic and baggage drop-off; we will discuss a suitable departure time with you." },
      { title: "Confirm your private transfer", text: "Tell us your group size and baggage requirements. We will confirm availability, fare, meeting details and the agreed passenger drop-off point on WhatsApp before your trip." },
    ],
    questions: [
      { question: `Is the ${transferFareLabel} fare per person or for the whole vehicle?`, answer: `${transferFareLabel} is the published fare for the vehicle, not for each traveler. It accommodates up to four passengers and four suitcases. Confirm the details and availability before travel.` },
      { question: "How early should I leave Santiago to board my cruise?", answer: "Work backward from the cruise line's required boarding time, allowing for traffic, check-in and baggage handling. Send us your boarding window so we can agree on a pickup time. Travel times can vary, so confirm your plan in advance. An exact arrival time cannot be guaranteed." },
      { question: "Where will I be dropped off?", answer: "We will agree on a passenger drop-off point according to your cruise line's instructions and the port's access rules. A vehicle may not be able to enter restricted dock areas." },
      { question: "Do you offer a transfer from the cruise port back to Santiago?", answer: "Yes. If you are disembarking in Valparaíso instead, see the Valparaiso cruise port to Santiago option in the links below." },
      { question: "Is my private transfer automatically reserved when I open WhatsApp?", answer: "No. Send your trip details and wait for our direct confirmation of availability, pickup and fare before relying on the transfer booking." },
    ],
    planningReference: { url: "https://www.puertovalparaiso.cl/home-port-cruceros", label: "Official Puerto Valparaíso cruise calendar" },
    message: "Hello! I would like a private transfer from Santiago to Valparaiso cruise port.\n\nShip: \nEmbarkation date: \nRequired boarding time: \nSantiago hotel / pickup address: \nPreferred pickup time: \nPassengers: \nSuitcases: \n",
  },
];

export function whatsappUrl(message: string, source: string) {
  return "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message + "\n\nSource: website / " + source);
}

export function routeMetadata(route: TransferRoute): Metadata {
  const canonical = siteUrl + "/" + route.slug;
  return {
    title: route.title,
    description: route.description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title: route.title, description: route.description, url: canonical,
      siteName: company, locale: "en_US", type: "website",
      images: [{ url: "/hero.jpg", alt: "Santiago Valparaiso Transfer" }],
    },
    twitter: { card: "summary_large_image", title: route.title, description: route.description, images: ["/hero.jpg"] },
  };
}
