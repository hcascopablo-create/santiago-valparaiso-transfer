import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "../components/BrandLogo";
import AirportBookingForm from "../components/AirportBookingForm";
import { AirportRouteCards } from "../components/AirportOverview";
import { airportDestinations, airportDestinationPath, airportName, airportPath } from "../lib/airport-transfers";
import { company, siteUrl } from "../lib/transfer-routes";

const title = "Santiago Airport Transfers (SCL) | Private Rides from USD 45";
const description = "Pre-book a private airport transfer between Santiago Airport (SCL) and Santiago (USD 45), Valparaíso or Viña del Mar (USD 250 one way). Return and round-trip quotes available. Up to 4 passengers.";
const canonical = siteUrl + airportPath;

export const metadata: Metadata = {
  title, description, alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonical, siteName: company, locale: "en_US", type: "website", images: ["/hero.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/hero.jpg"] },
};

const schema = {
  "@context": "https://schema.org", "@type": "Service", "@id": canonical + "#service",
  name: "Private airport transfers from and to Santiago International Airport (SCL)",
  serviceType: "Private pre-booked airport transportation",
  provider: { "@id": siteUrl + "/#organization" },
  description,
  areaServed: [{ "@type": "City", name: "Santiago" }, { "@type": "City", name: "Valparaíso" }, { "@type": "City", name: "Viña del Mar" }],
  url: canonical,
  offers: airportDestinations.filter((destination) => destination.oneWayUsd !== null).map((destination) => ({
    "@type": "Offer", name: `One-way private airport transfer between SCL and ${destination.city}`,
    price: String(destination.oneWayUsd), priceCurrency: "USD",
    description: "One way per private vehicle for up to 4 passengers; advance booking subject to confirmation.",
    url: siteUrl + airportDestinationPath(destination),
  })),
};

export default function AirportTransfersPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <BrandLogo />
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-teal-800">
            <Link href="/">City transfers</Link><Link href="/private-tours">Private tours</Link>
          </div>
        </nav>
      </header>
      <section className="bg-slate-100">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 py-10 sm:px-8 md:py-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="rounded-3xl bg-slate-900 bg-cover bg-center p-7 text-white sm:p-9" style={{ backgroundImage: "linear-gradient(125deg, rgba(15,23,42,.97), rgba(15,23,42,.76)), url('/hero.jpg')" }}>
              <p className="text-xs font-bold uppercase tracking-widest text-teal-200">{airportName}</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Your private transfer to and from Santiago Airport</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-100">Arrive comfortably, return when your stay is over, or arrange the two journeys together. Private transportation for up to four passengers.</p>
              <div className="mt-7 border-t border-white/30 pt-5">
                <p className="text-sm font-semibold text-teal-200">One-way SCL ↔ Santiago</p>
                <p className="mt-1 text-4xl font-extrabold">USD 45</p>
                <p className="mt-1 text-sm text-slate-200">Per private vehicle. Round trips are individually quoted.</p>
              </div>
              <a href="#airport-booking" className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 font-bold text-slate-900">Request your transfer</a>
            </div>
            <section className="mt-7">
              <h2 className="mb-4 text-2xl font-bold">Airport transfer prices and routes</h2>
              <AirportRouteCards />
            </section>
          </div>
          <AirportBookingForm />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-3xl font-bold">How airport transfers work</h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            ["Choose your destination", "Santiago, Valparaíso, Viña del Mar or another city by individual quotation."],
            ["Share your flight and accommodation", "Provide arrival and/or departure details and your group size. We arrange a suitable pickup time and agreed meeting point."],
            ["Confirm on WhatsApp", "Send your request and wait for us to confirm availability, total fare and pickup arrangements. A message alone is not a confirmed reservation."],
          ].map(([heading, body], index) => <li key={heading} className="rounded-2xl border border-slate-200 p-5"><p className="text-2xl font-bold text-teal-800">{index + 1}.</p><h3 className="mt-3 text-xl font-bold">{heading}</h3><p className="mt-2 leading-relaxed text-slate-600">{body}</p></li>)}
        </ol>
        <h2 className="mt-12 text-3xl font-bold">Frequently asked questions</h2>
        <dl className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-5">
          {[
            ["Can I book only the journey back to the airport?", "Yes. Choose airport pickup, departure to SCL, or both. The published one-way price applies to either direction for the selected fixed-price route."],
            ["Is there a special round-trip fare?", "We quote round trips individually. Select both journeys and share the two flight schedules and pickup/drop-off addresses; we will confirm the total price before booking."],
            ["What happens if my flight changes?", "Contact us via WhatsApp with your new details. Revised meeting times and availability will be confirmed directly."],
            ["How many travelers and suitcases can I bring?", "The private vehicle accommodates up to four passengers and four suitcases. Let us know about oversized bags, child seats or special requirements in advance."],
            ["Can I reserve transport to a different city?", "Yes, choose Other destinations and provide the exact city and address. Availability and fare are quoted separately."],
          ].map(([question, answer]) => <div key={question} className="py-4"><dt className="font-bold">{question}</dt><dd className="mt-2 leading-relaxed text-slate-600">{answer}</dd></div>)}
        </dl>
      </section>
      <footer className="bg-slate-900 px-6 py-10 text-white">
        <div className="mx-auto max-w-6xl"><p className="font-bold">Santiago Valparaíso Transfer</p><p className="mt-2 text-sm text-slate-300">Private transfers and tours in Chile · +56 9 3236 0009</p><div className="mt-4 flex flex-wrap gap-5 text-sm"><Link href="/" className="underline">Main website</Link><Link href="/private-tours" className="underline">Private day tours</Link></div></div>
      </footer>
    </main>
  );
}
