import Link from "next/link";
import { FaPlaneArrival, FaPlaneDeparture } from "react-icons/fa";
import { airportDestinations, airportDestinationPath, airportPath, airportRate, type AirportDestination } from "../lib/airport-transfers";

export function AirportRouteCards({ exclude }: { exclude?: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {airportDestinations.filter((item) => item.slug !== exclude).map((item: AirportDestination) => (
        <Link key={item.slug} href={airportDestinationPath(item)} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-700 hover:shadow-md">
          <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-teal-800"><FaPlaneArrival aria-hidden="true" /> Airport SCL ↔ {item.city}</span>
          <h3 className="mt-3 text-xl font-bold text-slate-900">{item.city === "Other destinations" ? "Private transfers to other cities" : `Santiago Airport to ${item.city} private transfer`}</h3>
          <p className="mt-3 text-3xl font-extrabold text-teal-800">{airportRate(item, "arrival")}</p>
          <p className="mt-1 text-sm text-slate-600">{item.oneWayUsd !== null ? "One way per vehicle · up to 4 passengers" : "Individual quotation · up to 4 passengers"}</p>
          <p className="mt-2 text-sm text-slate-600">Arrival, departure or round-trip quote.</p>
          <span className="mt-4 font-semibold text-teal-800 underline underline-offset-4">Transfer details &amp; booking</span>
        </Link>
      ))}
    </div>
  );
}

export default function AirportOverview() {
  return (
    <section id="airport-transfers" className="bg-slate-50 py-14 text-slate-900 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-teal-800"><FaPlaneArrival aria-hidden="true" /><FaPlaneDeparture aria-hidden="true" /> Santiago International Airport (SCL)</div>
            <h2 className="text-3xl font-bold leading-tight md:text-4xl">Private airport transfers in Chile</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">Arrange your airport pickup when you arrive, a ride back to SCL at the end of your stay, or request both trips together.</p>
          </div>
          <Link href={airportPath} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-teal-800 px-6 py-3 font-bold text-white hover:bg-teal-900">Book an airport transfer</Link>
        </div>
        <AirportRouteCards />
      </div>
    </section>
  );
}
