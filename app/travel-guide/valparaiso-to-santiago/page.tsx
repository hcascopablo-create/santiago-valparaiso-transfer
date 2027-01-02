import type { Metadata } from "next";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";
import { siteUrl, transferFareUsd, transferFareLabel, whatsappUrl } from "../../lib/transfer-routes";

const path = "/travel-guide/valparaiso-to-santiago";
const title = "How to Get from Valparaíso to Santiago, Chile | Travel Guide";
const description = "Compare bus and private transfers from Valparaíso to Santiago hotels, SCL airport or your cruise connection. Plan luggage, timing and the total fare.";
const canonical = siteUrl + path;

export const metadata: Metadata = {
  title, description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonical, type: "article", siteName: "Santiago Valparaíso Transfer", locale: "en_US" },
  twitter: { card: "summary", title, description },
};

const groupShares = [1, 2, 3, 4].map(passengers => ({
  passengers,
  share: (transferFareUsd / passengers).toFixed(2),
}));

const transportLinks = [
  { href: "/valparaiso-to-santiago", name: "Valparaíso to Santiago hotel transfer", text: "For travelers leaving an accommodation on the coast." },
  { href: "/valparaiso-cruise-port-to-santiago", name: "Valparaíso cruise port to Santiago", text: "For disembarking cruise passengers with luggage." },
  { href: "/airport-transfers/valparaiso", name: "Valparaíso to Santiago Airport (SCL)", text: "For an agreed airport drop-off or a separately arranged airport transfer." },
  { href: "/santiago-to-valparaiso", name: "Santiago to Valparaíso transfer", text: "For the journey in the opposite direction." },
  { href: "/santiago-to-valparaiso-cruise-port", name: "Santiago hotel to Valparaíso cruise port", text: "For travelers about to board a cruise." },
  { href: "/private-tours/valparaiso-day-trip", name: "Valparaíso day trip from Santiago", text: "For a round-trip sightseeing itinerary, not a point-to-point transfer." },
];

export default function Page() {
  const contact = whatsappUrl("Hello! I am planning a trip between Valparaiso and Santiago. My travel date, pickup location, destination, passengers and luggage are: ", "valparaiso-travel-guide");
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
      { "@type": "ListItem", position: 2, name: "Valparaíso to Santiago travel guide", item: canonical },
    ],
  };
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <header className="border-b border-slate-200">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <BrandLogo />
          <Link href="/valparaiso-to-santiago" className="font-semibold text-blue-700 underline underline-offset-4">Private transfer details</Link>
        </nav>
      </header>
      <article className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-600"><Link href="/" className="underline">Home</Link> / Travel guide</nav>
        <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-5xl">How to get from Valparaíso to Santiago, Chile</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-700">Whether you are finishing a cruise, changing hotels or catching a flight, start with your exact destination. Santiago city and Santiago Airport (SCL) are different drop-off points. The right transport depends on your group, luggage and schedule.</p>
        <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
          <p className="font-semibold">Quick answer</p>
          <p className="mt-2 leading-relaxed">Valparaíso and Santiago are connected by Ruta 68. Allow roughly 1½–2 hours for the road journey in normal conditions, plus time for local traffic, terminal access and stops. Intercity buses are a useful option for independent travelers; a pre-booked private transfer avoids changing vehicles between your agreed pickup and destination. Actual travel time varies.</p>
        </div>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Bus, rental car or private transfer?</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 p-5"><h3 className="text-lg font-semibold">Intercity bus</h3><p className="mt-2 leading-relaxed text-slate-700">Good for flexible travelers. Check departures from the Valparaíso bus terminal to Santiago, and plan separate transport from the arrival terminal to your hotel or the airport. Compare current ticket prices and baggage allowances with the bus operator.</p></div>
            <div className="rounded-xl border border-slate-200 p-5"><h3 className="text-lg font-semibold">Rental car</h3><p className="mt-2 leading-relaxed text-slate-700">Useful if you want to drive independently. Check rental return locations and any one-way charges; allow for tolls, parking and restricted access in the hillside streets of Valparaíso.</p></div>
            <div className="rounded-xl border border-blue-200 p-5"><h3 className="text-lg font-semibold">Pre-booked private vehicle</h3><p className="mt-2 leading-relaxed text-slate-700">Useful for groups with suitcases or a specific pickup time. Our published city-to-city fare is {transferFareLabel} for the whole vehicle, up to four passengers and four suitcases. Confirm your pickup and destination before booking.</p><Link href="/valparaiso-to-santiago" className="mt-3 inline-block font-semibold text-blue-700 underline">See transfer details</Link></div>
          </div>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">How much does a private transfer cost per person?</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">The published {transferFareLabel} city-to-city fare is for the vehicle, not each passenger. Here is the equivalent cost when travelers split that fare equally; it is not a separate per-person ticket.</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {groupShares.map(({ passengers, share }) => <div key={passengers} className="rounded-xl border border-slate-200 p-4"><p className="text-sm text-slate-600">{passengers} {passengers === 1 ? "traveler" : "travelers"}</p><p className="mt-2 text-xl font-bold">USD {share}</p><p className="text-sm text-slate-600">per person</p></div>)}
          </div>
          <p className="mt-3 text-sm text-slate-600">Rounded to cents. Confirm total fare, capacity and availability directly; additional stops and custom services are quoted separately.</p>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">If you are arriving by cruise ship</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-slate-700">
            <li>Check your cruise documents: Valparaíso and San Antonio are separate ports. Confirm the exact terminal and disembarkation schedule.</li>
            <li>Arrange pickup after your ship releases passengers and you collect your luggage. Share the ship name, travel date, group size and baggage information.</li>
            <li>Confirm your meeting point outside any restricted areas. If the schedule changes, contact your transfer provider before leaving the terminal.</li>
            <li>If flying from SCL on the same day, allow extra time for the road journey, traffic and airport check-in. Follow your airline&apos;s advice; no exact arrival time can be guaranteed.</li>
          </ol>
          <p className="mt-4 text-sm text-slate-600">Planning references: <a href="https://www.puertovalparaiso.cl/itinerario-de-cruceros" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">Puerto Valparaíso cruise schedule</a> and <a href="https://chile.travel/destinos/valparaiso/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline">Chile Travel destination and transport information</a>.</p>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Choose the transfer that matches your trip</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {transportLinks.map(item => <Link key={item.href} href={item.href} className="rounded-xl border border-slate-200 p-5 hover:border-blue-600 hover:bg-blue-50"><h3 className="font-semibold text-blue-700 underline underline-offset-4">{item.name}</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{item.text}</p></Link>)}
          </div>
        </section>
        <section className="mt-12 rounded-2xl bg-slate-50 p-6">
          <h2 className="text-2xl font-bold">Request availability</h2>
          <p className="mb-5 mt-3 leading-relaxed text-slate-700">Send your date, pickup point, destination, preferred time and passenger and suitcase count. Santiago Valparaíso Transfer will confirm availability and the agreed fare with you directly.</p>
          <a href={contact} target="_blank" rel="noopener noreferrer" data-svt-event="whatsapp_click" data-svt-source="valparaiso-travel-guide" className="inline-flex rounded-xl bg-green-700 px-6 py-4 font-bold text-white hover:bg-green-800">Ask on WhatsApp</a>
          <p className="mt-4 text-sm"><a href="mailto:reservas@santiagovalparaisotransfer.cl" className="font-semibold text-blue-700 underline break-all">reservas@santiagovalparaisotransfer.cl</a></p>
        </section>
      </article>
    </main>
  );
}
