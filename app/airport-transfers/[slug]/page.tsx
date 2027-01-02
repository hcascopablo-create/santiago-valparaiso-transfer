import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";
import AirportBookingForm from "../../components/AirportBookingForm";
import { AirportRouteCards } from "../../components/AirportOverview";
import { airportDestinations, airportDestinationPath, airportName, airportPath, airportRate } from "../../lib/airport-transfers";
import { company, siteUrl } from "../../lib/transfer-routes";
import { airportGuide } from "../../lib/airport-route-guide";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return airportDestinations.map(({ slug }) => ({ slug }));
}

async function getDestination(params: Props["params"]) {
  const { slug } = await params;
  const destination = airportDestinations.find((item) => item.slug === slug);
  if (!destination) notFound();
  return destination;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const destination = await getDestination(params);
  const { title, description } = destination;
  const canonical = siteUrl + airportDestinationPath(destination);
  return {
    title, description, alternates: { canonical }, robots: { index: true, follow: true },
    openGraph: { title, description, url: canonical, siteName: company, locale: "en_US", type: "website", images: ["/hero.jpg"] },
    twitter: { card: "summary_large_image", title, description, images: ["/hero.jpg"] },
  };
}

export default async function AirportDestinationPage({ params }: Props) {
  const destination = await getDestination(params);
  const canonical = siteUrl + airportDestinationPath(destination);
  const guide = airportGuide(destination.slug);
  const schema = {
    "@context": "https://schema.org", "@type": "Service", "@id": canonical + "#service",
    name: destination.headline, description: destination.description, url: canonical,
    serviceType: "Private pre-booked airport transfer",
    provider: { "@id": siteUrl + "/#organization" },
    areaServed: destination.slug === "custom-destination" ? { "@type": "Country", name: "Chile" } : { "@type": "City", name: destination.city },
    ...(destination.oneWayUsd === null ? {} : {
      offers: {
        "@type": "Offer", price: String(destination.oneWayUsd), priceCurrency: "USD",
        name: `One-way private transfer between SCL and ${destination.city}`,
        description: "Per private vehicle, up to four passengers, either direction; advance booking subject to confirmation.",
        url: canonical,
      },
    }),
  };
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
      { "@type": "ListItem", position: 2, name: "Airport transfers", item: siteUrl + airportPath },
      { "@type": "ListItem", position: 3, name: destination.city, item: canonical },
    ],
  };
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {[schema, breadcrumb].map((item) => <script key={item["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }} />)}
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5"><BrandLogo /><Link href={airportPath} className="font-semibold text-teal-800 underline underline-offset-4">All airport transfers</Link></nav>
      </header>
      <section className="bg-slate-100">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 py-10 sm:px-8 md:py-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 text-sm text-slate-700">
              <Link href="/" className="underline">Home</Link><span aria-hidden="true">/</span><Link href={airportPath} className="underline">Airport transfers</Link><span aria-hidden="true">/</span><span>{destination.city}</span>
            </nav>
            <div className="rounded-3xl bg-slate-900 bg-cover bg-center p-7 text-white sm:p-9" style={{ backgroundImage: "linear-gradient(120deg, rgba(15,23,42,.97), rgba(15,23,42,.82)), url('/hero.jpg')" }}>
              <p className="text-xs font-bold uppercase tracking-widest text-teal-200">{airportName}</p>
              <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{destination.headline}</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-100">{destination.intro}</p>
              <div className="mt-7 border-t border-white/30 pt-5">
                <p className="text-sm font-semibold text-teal-200">{destination.oneWayUsd !== null ? "One-way private transfer — either direction" : "Tailored private transport"}</p>
                <p className="mt-1 text-4xl font-bold">{airportRate(destination, "arrival")}</p>
                <p className="mt-1 text-sm text-slate-200">Up to 4 passengers and 4 suitcases. Round-trip fare is quoted individually.</p>
              </div>
              <a href="#airport-booking" className="mt-6 inline-flex rounded-xl bg-white px-5 py-3 font-bold text-slate-900">Request your transfer</a>
            </div>
            <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-2xl font-bold">Plan your journey</h2>
              <ul className="mb-4 mt-4 list-disc space-y-2 pl-5 text-slate-700">{destination.places.map((place) => <li key={place}>{place}</li>)}</ul>
              <p className="leading-relaxed text-slate-600">{destination.planning}</p>
            </section>
          </div>
          <AirportBookingForm destinationSlug={destination.slug} />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-3xl font-bold">Questions before your trip</h2>
        <dl className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-5">
          {[
            ["How much is the airport transfer?", destination.oneWayUsd !== null ? `USD ${destination.oneWayUsd} per private vehicle for a one-way journey between SCL and ${destination.city}, in either direction. Round trips are quoted individually.` : "Send your route and address for a quote. We confirm the fare and availability before you travel."],
            ["Can I book my arrival and departure together?", "Yes. Select round trip and share both flight schedules. We will quote and confirm both journeys together."],
            ["Where will I meet my driver?", "You will receive the agreed pickup point and time before the transfer. Airport meeting arrangements depend on the terminal and applicable access rules."],
            ["Does submitting a request reserve my ride immediately?", "No. Send your request on WhatsApp and wait for confirmation of availability, meeting details and total fare."],
          ].map(([question, answer]) => <div key={question} className="py-4"><dt className="font-bold">{question}</dt><dd className="mt-2 leading-relaxed text-slate-600">{answer}</dd></div>)}
        </dl>
        <section className="mt-10" aria-labelledby="route-guide">
          <h2 id="route-guide" className="text-2xl font-bold">{guide.heading}</h2>
          <dl className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 px-5">
            {guide.questions.map(({ question, answer }) => (
              <div key={question} className="py-4">
                <dt className="font-bold">{question}</dt>
                <dd className="mt-2 leading-relaxed text-slate-600">{answer}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-8 text-2xl font-bold">Other ways to plan your trip</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {guide.related.map(({ href, label, description }) => (
              <li key={href} className="rounded-2xl border border-slate-200 p-5">
                <Link href={href} className="font-semibold text-teal-800 underline underline-offset-4">{label}</Link>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <h2 className="mb-5 mt-12 text-3xl font-bold">Explore other airport transfer routes</h2>
        <AirportRouteCards exclude={destination.slug} />
      </section>
      <footer className="bg-slate-900 px-6 py-10 text-white"><div className="mx-auto max-w-6xl"><p className="font-bold">Santiago Valparaíso Transfer</p><p className="mt-2 text-sm text-slate-300">Private transfers and tours in Chile · <a href="tel:+56932360009" className="underline">+56 9 3236 0009</a> · <a href="mailto:reservas@santiagovalparaisotransfer.cl" className="break-all underline">reservas@santiagovalparaisotransfer.cl</a></p><div className="mt-4 flex flex-wrap gap-5 text-sm"><Link href="/" className="underline">Home</Link><Link href={airportPath} className="underline">All airport transfers</Link><Link href="/private-tours" className="underline">Private tours</Link></div></div></footer>
    </main>
  );
}
