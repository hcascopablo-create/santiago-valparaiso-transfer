import CentralBookingForm from "./CentralBookingForm";

export default function AirportBookingForm({ destinationSlug }: { destinationSlug?: string }) {
  const route = destinationSlug === "valparaiso" ? "airport-valparaiso"
    : destinationSlug === "vina-del-mar" ? "airport-vina"
    : destinationSlug === "custom-destination" ? "other" : "airport-santiago";
  return <div id="airport-booking" className="scroll-mt-6"><CentralBookingForm initialRoute={route}/></div>;
}
