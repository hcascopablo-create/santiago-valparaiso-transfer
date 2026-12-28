import Link from "next/link";
import { privateTours, tourPath, tourDetailPath, tourRate, tourRateBasis, tourIncludes } from "../lib/tours";

export default function TourOverview() {
  return (
    <section id="private-tours" className="bg-white py-16 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Private day tours in Chile</h2>
            <p className="mt-3 max-w-2xl text-slate-600">Explore Santiago, the coast, wine country or other destinations in central Chile. {tourIncludes}, up to 4 passengers.</p>
          </div>
          <Link href={tourPath} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-slate-900 px-6 py-3 font-bold text-white hover:bg-slate-800">Explore all tours</Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {privateTours.map((tour) => (
            <Link key={tour.id} href={tourDetailPath(tour)} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-blue-600 hover:bg-blue-50/40">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{tour.location}</p>
              <h3 className="mt-3 text-xl font-bold">{tour.name}</h3>
              <p className="mt-4 text-3xl font-bold text-blue-700">{tourRate(tour)}</p>
              <p className="mt-1 text-sm text-slate-600">{tour.ratePeriod}</p>
              <p className="mt-1 text-xs text-slate-600">{tourRateBasis}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-blue-700">Tour details &amp; booking</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
