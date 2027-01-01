"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import {
  airportDestinations, airportDirectionLabels, airportRate, airportSource,
  airportBookingMessage, validRoundTripDates, type AirportDirection, type AirportTrip,
} from "../lib/airport-transfers";
import { whatsappUrl } from "../lib/transfer-routes";

const fieldClass = "mt-1.5 block w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 focus:border-teal-700 focus:outline-2 focus:outline-teal-700/30";
const labelClass = "block min-w-0 text-sm font-semibold text-slate-800";

export default function AirportBookingForm({ destinationSlug }: { destinationSlug?: string }) {
  const [destination, setDestination] = useState(destinationSlug || "santiago");
  const [direction, setDirection] = useState<AirportDirection>("arrival");
  const [customCity, setCustomCity] = useState("");
  const [arrivalDate, setArrivalDate] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [arrivalFlight, setArrivalFlight] = useState("");
  const [arrivalAddress, setArrivalAddress] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [departureFlight, setDepartureFlight] = useState("");
  const [departureAddress, setDepartureAddress] = useState("");
  const [sameAddress, setSameAddress] = useState(true);
  const [passengers, setPassengers] = useState("1");
  const [suitcases, setSuitcases] = useState("1");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [preparedRequest, setPreparedRequest] = useState(false);
  const contactRef = useRef<HTMLAnchorElement>(null);
  const selected = airportDestinations.find((item) => item.slug === destination) ?? airportDestinations[0];
  const trip: AirportTrip = {
    destination: selected, direction, customCity,
    arrivalDate, arrivalTime, arrivalFlight, arrivalAddress,
    departureDate, departureTime, departureFlight,
    departureAddress: direction === "round-trip" && sameAddress ? arrivalAddress : departureAddress,
    passengers, suitcases, name, notes,
  };
  const fare = airportRate(selected, direction);
  const contact = whatsappUrl(airportBookingMessage(trip), airportSource(selected, direction));

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreparedRequest(false);
    setError("");
    if (!validRoundTripDates(trip)) {
      setError("Please check your return flight: its date and time must be after your arrival flight.");
      return;
    }
    if (!name.trim() || (direction !== "departure" && !arrivalAddress.trim()) || (direction !== "arrival" && !trip.departureAddress.trim()) || (selected.slug === "custom-destination" && !customCity.trim())) {
      setError("Please enter your name, destination and accommodation address for the selected journey.");
      return;
    }
    setPreparedRequest(true);
    contactRef.current?.click();
  }

  return (
    <div id="airport-booking" className="scroll-mt-6 rounded-3xl border border-slate-200 bg-white p-5 text-slate-900 shadow-xl sm:p-7">
      <h2 className="text-2xl font-bold sm:text-3xl">Request your airport transfer</h2>
      <p className="mt-2 text-sm text-slate-600">Send your request directly through our website. We check availability before payment.</p>
      <Link href={"/?route="+(destinationSlug==="valparaiso"?"airport-valparaiso":destinationSlug==="vina-del-mar"?"airport-vina":destinationSlug==="custom-destination"?"other":"airport-santiago")+"#book-transfer"} className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-teal-800 px-4 py-3 font-bold text-white">Request transfer online</Link>
      <p className="mt-5 text-sm font-semibold text-slate-700">Prefer to share flight details directly by WhatsApp? Use the alternative form below instead.</p>
      <form onSubmit={submit} onChange={() => { setError(""); setPreparedRequest(false); }} className="mt-6 space-y-5">
        {!destinationSlug && <label className={labelClass}>Destination
          <select className={fieldClass} value={destination} onChange={(e) => setDestination(e.target.value)} required>
            {airportDestinations.map((item) => <option key={item.slug} value={item.slug}>{item.city}</option>)}
          </select>
        </label>}
        {selected.slug === "custom-destination" && <label className={labelClass}>Destination city or town
          <input className={fieldClass} value={customCity} onChange={(e) => setCustomCity(e.target.value)} maxLength={100} placeholder="e.g. a city or coastal town" required />
        </label>}
        <fieldset>
          <legend className="text-sm font-semibold text-slate-800">Which service do you need?</legend>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {([
              ["arrival", "Airport pickup", "On arrival"],
              ["departure", "To the airport", "On departure"],
              ["round-trip", "Round trip", "Both journeys"],
            ] as const).map(([value, label, detail]) => (
              <label key={value} className={`flex min-h-20 cursor-pointer flex-col items-start rounded-xl border p-3 ${direction === value ? "border-teal-700 bg-teal-50 ring-1 ring-teal-700" : "border-slate-200 hover:bg-slate-50"}`}>
                <div className="flex items-center gap-2">
                  <input type="radio" className="accent-teal-700" name="airport-direction" value={value} checked={direction === value} onChange={() => setDirection(value)} />
                  <span className="text-sm font-bold">{label}</span>
                </div>
                <span className="mt-1 text-xs text-slate-600">{detail}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {direction !== "departure" && (
          <fieldset className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <legend className="px-2 font-bold text-teal-800">Arrival at SCL</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className={labelClass}>Arrival date<input type="date" className={fieldClass} value={arrivalDate} onChange={(e) => setArrivalDate(e.target.value)} required /></label>
              <label className={labelClass}>Flight arrival time<input type="time" className={fieldClass} value={arrivalTime} onChange={(e) => setArrivalTime(e.target.value)} required /></label>
            </div>
            <label className={labelClass}>Arrival flight number (if known)<input className={fieldClass} placeholder="e.g. LA 603" value={arrivalFlight} onChange={(e) => setArrivalFlight(e.target.value)} maxLength={30} /></label>
            <label className={labelClass}>Hotel / accommodation or drop-off address<input className={fieldClass} value={arrivalAddress} onChange={(e) => setArrivalAddress(e.target.value)} maxLength={160} placeholder="Hotel name and address" required /></label>
          </fieldset>
        )}
        {direction !== "arrival" && (
          <fieldset className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <legend className="px-2 font-bold text-teal-800">Departure from SCL</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className={labelClass}>Departure date<input type="date" className={fieldClass} min={direction === "round-trip" ? arrivalDate || undefined : undefined} value={departureDate} onChange={(e) => setDepartureDate(e.target.value)} required /></label>
              <label className={labelClass}>Flight departure time<input type="time" className={fieldClass} value={departureTime} onChange={(e) => setDepartureTime(e.target.value)} required /></label>
            </div>
            <label className={labelClass}>Departure flight number (if known)<input className={fieldClass} placeholder="e.g. AA 912" value={departureFlight} onChange={(e) => setDepartureFlight(e.target.value)} maxLength={30} /></label>
            {direction === "round-trip" && <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" className="h-4 w-4 accent-teal-700" checked={sameAddress} onChange={(e) => setSameAddress(e.target.checked)} /> Use the same accommodation for the return pickup</label>}
            {(direction !== "round-trip" || !sameAddress) && <label className={labelClass}>Return pickup address<input className={fieldClass} value={departureAddress} onChange={(e) => setDepartureAddress(e.target.value)} maxLength={160} placeholder="Hotel name or pickup address" required /></label>}
          </fieldset>
        )}
        <p className="text-xs leading-relaxed text-slate-600">Use local Chilean date and time. Pickup times and meeting points are agreed directly before booking.</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className={labelClass}>Passengers<select className={fieldClass} value={passengers} onChange={(e) => setPassengers(e.target.value)}>{[1,2,3,4].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
          <label className={labelClass}>Suitcases<select className={fieldClass} value={suitcases} onChange={(e) => setSuitcases(e.target.value)}>{[0,1,2,3,4].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
        </div>
        <label className={labelClass}>Full name<input autoComplete="name" className={fieldClass} value={name} onChange={(e) => setName(e.target.value)} maxLength={100} required /></label>
        <label className={labelClass}>Extra requirements (optional)<textarea className={fieldClass + " resize-y"} rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={250} placeholder="Child seat, oversized luggage, cruise details, etc." /></label>
        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-4" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-wide text-teal-800">{airportDirectionLabels[direction]}</p>
          <p className="mt-1 text-3xl font-extrabold text-teal-900">{fare}</p>
          <p className="mt-1 text-sm text-slate-700">{fare === "Request a quote" ? "We will confirm your individual fare directly on WhatsApp." : "One way · per private vehicle, up to 4 passengers."}</p>
        </div>
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-semibold text-red-800">{error}</p>}
        <button type="submit" className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-4 text-center font-bold text-white hover:bg-green-800"><FaWhatsapp size={24} aria-hidden="true" /> Request on WhatsApp</button>
        <a hidden={!preparedRequest} ref={contactRef} href={contact} target="_blank" rel="noopener noreferrer" data-svt-event="whatsapp_click" data-svt-source={airportSource(selected, direction)} className="text-sm font-semibold text-green-700 underline">Open your prepared WhatsApp request</a>
        <p className="text-center text-xs leading-relaxed text-slate-600">You will review and send your message in WhatsApp. No payment is taken here; the booking is confirmed only after we agree on availability and fare. Booking details are not sent to Analytics.</p>
      </form>
    </div>
  );
}
