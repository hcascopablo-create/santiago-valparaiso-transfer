import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "../components/BrandLogo";
import { FaWhatsapp } from "react-icons/fa";
import { company, siteUrl, whatsappUrl } from "../lib/transfer-routes";
import { privateTours, tourMessage, tourPath, tourDetailPath, tourRate, tourRateBasis, tourIncludes, tourExcludes } from "../lib/tours";

const title = "Private Day Tours in Chile | Santiago, Valparaíso & Viña del Mar";
const description = "Private day tours with driver and guide. Santiago USD 380; Valparaíso or Viña del Mar round trip USD 450 per vehicle. Custom vineyard trips by quotation.";
const canonical = siteUrl + tourPath;

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonical, siteName: company, type: "website", locale: "en_US" },
  twitter: { card: "summary", title, description },
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": canonical + "#service",
  name: "Private day tours in Central Chile",
  description,
  serviceType: "Private guided day tours with driver and vehicle",
  provider: {"@id":siteUrl + "/#organization"},
  areaServed: [{ "@type": "City", name: "Santiago" }, { "@type": "City", name: "Valparaíso" }, { "@type": "City", name: "Viña del Mar" }, { "@type": "Place", name: "Central Chile" }],
  url: canonical,
  offers: privateTours.filter((tour) => tour.rateUsd !== null).map((tour) => ({
    "@type": "Offer",
    name: tour.name,
    description: tour.ratePeriod + ". " + tourRateBasis + ". " + tourIncludes + ". " + tourExcludes,
    price: String(tour.rateUsd),
    priceCurrency: "USD",
    url: siteUrl + tourDetailPath(tour),
  })),
};

export default function PrivateToursPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(service).replace(/</g, "\\u003c")}} />
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <BrandLogo />
          <Link href="/#popular-routes" className="text-sm font-semibold text-blue-700 underline underline-offset-4">Private transfers</Link>
        </nav>
      </header>
      <section className="bg-slate-900 bg-cover bg-center text-white" style={{backgroundImage:"linear-gradient(90deg, rgba(15,23,42,.92), rgba(15,23,42,.7)), url('/hero.jpg')"}}>
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Private day tours in Central Chile</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-100">Discover Santiago, Valparaíso, Viña del Mar, vineyards or a destination of your choice. Travel in a private vehicle with driver and guide service for up to four passengers. Arrange your day trip and sightseeing stops directly with us in advance.</p>
          <a href="#tour-options" className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-white px-6 py-3 font-bold text-slate-900 hover:bg-slate-100">View tours &amp; prices</a>
        </div>
      </section>
      <section id="tour-options" className="mx-auto max-w-6xl scroll-mt-4 px-6 py-14 md:py-20">
        <h2 className="text-3xl font-bold">Choose your private tour</h2>
        <p className="mt-3 max-w-3xl text-slate-600">The stops below are ideas for your itinerary. Confirm the schedule and availability before travelling.</p>
        <div className="mt-6 grid gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
          <div><p className="font-bold text-slate-900">Included</p><p className="mt-1 text-sm text-slate-700">{tourIncludes} for up to 4 passengers.</p></div>
          <div><p className="font-bold text-slate-900">Not included</p><p className="mt-1 text-sm text-slate-700">{tourExcludes}</p></div>
        </div>
        <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2">
          {privateTours.map((tour) => (
            <article id={tour.id} key={tour.id} className="flex scroll-mt-4 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <p className="text-sm font-semibold text-slate-500">{tour.location}</p>
              <h3 className="mt-2 text-2xl font-bold">{tour.name}</h3>
              <p className="mt-3 leading-relaxed text-slate-700">{tour.description}</p>
              <p className="mt-5 text-3xl font-bold text-blue-700">{tourRate(tour)}</p>
              <p className="mt-1 text-sm text-slate-600">{tour.ratePeriod}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">{tourRateBasis}</p>
              <ul className="my-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
                {tour.ideas.map((idea) => <li key={idea}>{idea}</li>)}
              </ul>
              <Link href={tourDetailPath(tour)} className="mb-4 inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 px-4 py-2 text-center font-semibold text-blue-700 hover:border-blue-600 hover:bg-blue-50">View itinerary &amp; tour details</Link>
              <a href={whatsappUrl(tourMessage(tour),tour.id)} target="_blank" rel="noopener noreferrer" data-svt-event="whatsapp_click" data-svt-source={tour.id} className="mt-auto inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-center font-bold text-white hover:bg-green-800">
                <FaWhatsapp aria-hidden="true" size={22}/>{tour.rateUsd === null ? "Request a custom quote" : "Request this tour"}
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-slate-50 px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold">Plan your private tour</h2>
          <dl className="mt-6 divide-y divide-slate-200">
            <div className="py-5"><dt className="font-bold">Is the price per passenger or for the whole vehicle?</dt><dd className="mt-2 leading-relaxed text-slate-700">The prices are for one private vehicle carrying up to four passengers, not per person. {tourIncludes} are included. {tourExcludes}</dd></div>
            <div className="py-5"><dt className="font-bold">Are the coastal tours round trips?</dt><dd className="mt-2 leading-relaxed text-slate-700">Yes. The published USD 450 fare per private vehicle (up to four passengers) applies to a round trip from Santiago to Valparaíso or to Viña del Mar. Request a separate quote for combined or additional destinations.</dd></div>
            <div className="py-5"><dt className="font-bold">Can I visit vineyards or another destination?</dt><dd className="mt-2 leading-relaxed text-slate-700">Yes. Share your preferred wineries or other places in central Chile, your date and your group size. We will quote your custom itinerary separately before confirming.</dd></div>
            <div className="py-5"><dt className="font-bold">Can I customize the stops?</dt><dd className="mt-2 leading-relaxed text-slate-700">Tell us your preferred route, travel interests and time requirements. We will agree on a practical itinerary and pickup details with you in advance.</dd></div>
            <div className="py-5"><dt className="font-bold">How do I reserve?</dt><dd className="mt-2 leading-relaxed text-slate-700">Choose your tour and send the request on WhatsApp. Your tour is reserved only after we have confirmed the itinerary, availability and fare.</dd></div>
          </dl>
        </div>
      </section>
      <footer className="bg-slate-900 px-6 py-10 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xl font-bold">More about our services</h2>
          <ul className="mt-4 space-y-3">
            <li><Link href="/" className="text-sky-200 underline underline-offset-4">Private door-to-door transfers &amp; bookings</Link></li>
            <li><Link href="/leave-a-review" className="text-sky-200 underline underline-offset-4">Leave a review after your trip</Link></li>
          </ul>
          <p className="mt-8 text-sm text-slate-300">Santiago Valparaíso Transfer · Chile · +56 9 3236 0009</p>
        </div>
      </footer>
    </main>
  );
}
