// Only these public routes and fixed button identifiers may enter Analytics.
export const GA_ID = "G-Z2HMZ61ZD9";
export const CONSENT_KEY = "svt-analytics-consent-v1";
export const SITE_URL = "https://santiagovalparaisotransfer.cl";

const titles: Record<string, string> = {
  "/": "Santiago Valparaiso Transfer",
  "/airport-transfers": "Santiago Airport private transfers",
  "/airport-transfers/santiago": "Santiago Airport to Santiago private transfer",
  "/airport-transfers/valparaiso": "Santiago Airport to Valparaiso private transfer",
  "/airport-transfers/vina-del-mar": "Santiago Airport to Vina del Mar private transfer",
  "/airport-transfers/custom-destination": "Santiago Airport custom private transfer",
  "/private-tours": "Private day tours in Central Chile",
  "/private-tours/santiago-city-tour": "Private Santiago city tour",
  "/private-tours/valparaiso-day-trip": "Valparaiso private day trip",
  "/private-tours/vina-del-mar-day-trip": "Vina del Mar private day trip",
  "/private-tours/wine-and-custom-tours": "Private wine and custom tours in Central Chile",
  "/santiago-to-valparaiso": "Santiago to Valparaiso",
  "/valparaiso-to-santiago": "Valparaiso to Santiago",
  "/travel-guide/valparaiso-to-santiago": "Valparaiso to Santiago travel guide",
  "/valparaiso-cruise-port-to-santiago": "Valparaiso cruise port to Santiago",
  "/santiago-to-valparaiso-cruise-port": "Santiago hotel to Valparaiso cruise port",
};

const sources: Record<string, string> = {
  "home-booking": "reservation_request",
  "airport-santiago-arrival": "airport_transfer_request",
  "airport-santiago-departure": "airport_transfer_request",
  "airport-santiago-round-trip": "airport_transfer_request",
  "airport-valparaiso-arrival": "airport_transfer_request",
  "airport-valparaiso-departure": "airport_transfer_request",
  "airport-valparaiso-round-trip": "airport_transfer_request",
  "airport-vina-del-mar-arrival": "airport_transfer_request",
  "airport-vina-del-mar-departure": "airport_transfer_request",
  "airport-vina-del-mar-round-trip": "airport_transfer_request",
  "airport-custom-destination-arrival": "airport_transfer_request",
  "airport-custom-destination-departure": "airport_transfer_request",
  "airport-custom-destination-round-trip": "airport_transfer_request",
  "tour-santiago": "tour_inquiry",
  "tour-valparaiso": "tour_inquiry",
  "tour-vina-del-mar": "tour_inquiry",
  "tour-custom": "tour_inquiry",
  "home-inquiry": "inquiry",
  "home-floating": "inquiry",
  "santiago-to-valparaiso": "route_inquiry",
  "valparaiso-to-santiago": "route_inquiry",
  "valparaiso-travel-guide": "route_inquiry",
  "valparaiso-cruise-port-to-santiago": "route_inquiry",
  "santiago-to-valparaiso-cruise-port": "route_inquiry",
};

export function publicPage(pathname: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  if (!Object.hasOwn(titles, path)) return null;
  return { page_path: path, page_location: SITE_URL + path, page_title: titles[path] };
}

export function referralOrigin(referrer: string) {
  try {
    const url = new URL(referrer);
    if (url.protocol === "https:" || url.protocol === "http:") return url.origin;
  } catch { /* No referrer or invalid URL. */ }
  return "";
}

export function contactEvent(pathname: string, source: string | undefined, hostname: string) {
  const page = publicPage(pathname);
  if (!page || hostname !== "wa.me" || !source || !Object.hasOwn(sources, source)) return null;
  return { ...page, contact_type: sources[source], contact_source: source };
}

export function isProduction(hostname: string) {
  return hostname === "santiagovalparaisotransfer.cl" || hostname === "www.santiagovalparaisotransfer.cl";
}
