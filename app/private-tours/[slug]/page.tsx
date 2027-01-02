import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import BrandLogo from "../../components/BrandLogo";
import { FaWhatsapp } from "react-icons/fa";
import { company, siteUrl, whatsappUrl } from "../../lib/transfer-routes";
import { privateTours, tourDetailPath, tourExcludes, tourIncludes, tourMessage, tourPath, tourRate, tourRateBasis } from "../../lib/tours";
import { tourDetail } from "../../lib/tour-details";
import { airportLinkForTour } from "../../lib/airport-route-guide";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return privateTours.map(({ slug }) => ({ slug }));
}

async function getTour(params: Props["params"]) {
  const { slug } = await params;
  const tour = privateTours.find((item) => item.slug === slug);
  if (!tour) notFound();
  return tour;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tour = await getTour(params);
  const { title, description } = tourDetail(tour);
  const canonical = siteUrl + tourDetailPath(tour);
  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: canonical, siteName: company, locale: "en_US", type: "website" },
    twitter: { card: "summary", title, description },
  };
}

function ContactButton({ label, contact, source }: { label: string; contact: string; source: string }) {
    return <a href={contact} target="_blank" rel="noopener noreferrer" data-svt-event="whatsapp_click" data-svt-source={source} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-4 text-center font-bold text-white hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 sm:w-auto"><FaWhatsapp size={23} aria-hidden="true" />{label}</a>;
}

export default async function TourDetailPage({ params }: Props) {
  const tour = await getTour(params);
  const detail = tourDetail(tour);
  const canonical = siteUrl + tourDetailPath(tour);
  const contact = whatsappUrl(tourMessage(tour), tour.id);
  const airportLink = airportLinkForTour(tour.id);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": canonical + "#service",
    name: tour.name,
    description: detail.description,
    serviceType: "Private guided day tour with driver and vehicle",
    provider: { "@id": siteUrl + "/#organization" },
    areaServed: detail.areas.map(name => ({ "@type": "Place", name })),
    url: canonical,
    ...(tour.rateUsd === null ? {} : {
      offers: {
        "@type": "Offer",
        name: tour.name,
        description: [tour.ratePeriod, tourRateBasis, tourIncludes, tourExcludes].join(". "),
        price: String(tour.rateUsd),
        priceCurrency: "USD",
        url: canonical,
      },
    }),
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
      { "@type": "ListItem", position: 2, name: "Private tours", item: siteUrl + tourPath },
      { "@type": "ListItem", position: 3, name: tour.name, item: canonical },
    ],
  };



  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <BrandLogo />
          <Link href={tourPath} className="font-semibold text-blue-700 underline underline-offset-4">All private tours</Link>
        </nav>
      </header>

      <section className="bg-slate-900 bg-cover bg-center text-white" style={{ backgroundImage: "linear-gradient(90deg, rgba(15,23,42,.96), rgba(15,23,42,.78)), url('/hero.jpg')" }}>
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-sm text-slate-200">
            <Link href="/" className="underline underline-offset-4 hover:text-white">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href={tourPath} className="underline underline-offset-4 hover:text-white">Private tours</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{tour.name}</span>
          </nav>
          <div className="grid gap-9 lg:grid-cols-[1.35fr_.65fr] lg:items-center">
            <div>
              <p className="mb-4 font-medium text-sky-200">{tour.location}</p>
              <h1 className="text-4xl font-bold leading-tight md:text-6xl">{detail.headline}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-100">{detail.intro}</p>
            </div>
            <aside aria-label="Tour price and booking" className="rounded-3xl bg-white p-6 text-slate-900 shadow-xl md:p-8">
              <p className="font-semibold text-slate-600">{tour.ratePeriod}</p>
              <p className="mt-2 text-4xl font-bold tracking-tight text-blue-700">{tourRate(tour)}</p>
              <p className="mt-3 text-sm font-semibold text-slate-700">{tourRateBasis}</p>
              <div className="my-6 space-y-4 border-y border-slate-200 py-5">
                <div><p className="font-bold">Included</p><p className="mt-1 text-sm text-slate-700">{tourIncludes}.</p></div>
                <div><p className="font-bold">Not included</p><p className="mt-1 text-sm text-slate-700">{tourExcludes}</p></div>
              </div>
              <ContactButton contact={contact} source={tour.id} label={tour.rateUsd === null ? "Request your quote on WhatsApp" : "Request availability on WhatsApp"} />
              <p className="mt-3 text-sm text-slate-600">Confirm the itinerary, availability and total fare with us before booking.</p>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <h2 className="text-3xl font-bold">{detail.itineraryTitle}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">These are suggested stops, not a fixed schedule. We will agree on your itinerary in advance based on your preferences, practical travel time and access to attractions.</p>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {detail.stops.map((stop, index) => (
            <li key={stop.title} className="rounded-2xl border border-slate-200 p-6">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-700" aria-hidden="true">{index + 1}</div>
              <h3 className="text-xl font-bold">{stop.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-700">{stop.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-9 grid gap-5 rounded-2xl bg-slate-50 p-6 md:grid-cols-2">
          {detail.planning.map(item => <div key={item.title}><h3 className="font-bold">{item.title}</h3><p className="mt-2 leading-relaxed text-slate-700">{item.text}</p></div>)}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-slate-600">For destination information, see {detail.references.map((reference, index) => <span key={reference.url}>{index > 0 ? "; " : ""}<a href={reference.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline underline-offset-4">{reference.label}</a></span>)}. Check current opening and admission conditions before your visit.</p>
      </section>

      <section className="bg-slate-50 px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold">Questions about your tour</h2>
          <dl className="mt-6 divide-y divide-slate-200">
            {detail.questions.map(faq => <div key={faq.question} className="py-5"><dt className="text-lg font-semibold">{faq.question}</dt><dd className="mt-2 leading-relaxed text-slate-700">{faq.answer}</dd></div>)}
          </dl>
          <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold">Request your private tour</h3>
            <p className="mb-5 mt-2 leading-relaxed text-slate-600">Send your date, pickup address, number of passengers and preferred places to visit. We will confirm the details directly with you.</p>
            <ContactButton contact={contact} source={tour.id} label={tour.rateUsd === null ? "Ask for a custom quote" : "Ask about this tour on WhatsApp"} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="text-2xl font-bold">Explore other private tours</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {privateTours.filter(other => other.id !== tour.id).map(other => <Link key={other.id} href={tourDetailPath(other)} className="rounded-2xl border border-slate-200 p-5 hover:border-blue-600 hover:bg-blue-50/40">
            <h3 className="font-bold">{other.name}</h3>
            <p className="mt-2 font-semibold text-blue-700">{tourRate(other)}</p>
            <p className="mt-1 text-sm text-slate-600">{other.ratePeriod} · per vehicle</p>
          </Link>)}
        </div>
        {detail.transferLink && <Link href={detail.transferLink.href} className="mt-6 inline-block font-semibold text-blue-700 underline underline-offset-4">{detail.transferLink.label}</Link>}
        {tour.id === "tour-valparaiso" && <p className="mt-4 text-sm leading-relaxed text-slate-700">Compare a sightseeing day trip with a point-to-point ride in our <Link href="/travel-guide/valparaiso-to-santiago" className="font-semibold text-blue-700 underline underline-offset-4">Valparaíso and Santiago transport guide</Link>.</p>}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="font-bold">Planning your arrival or departure?</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">Airport transportation is booked separately from your private tour. See prices and request an arrival, departure or round-trip transfer.</p>
          <Link href={airportLink.href} className="mt-3 inline-block font-semibold text-blue-700 underline underline-offset-4">{airportLink.label}</Link>
        </div>
      </section>

      <footer className="bg-slate-900 px-6 py-10 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-xl font-bold">{company}</h2>
          <ul className="mt-4 space-y-3">
            <li><Link href={tourPath} className="text-sky-200 underline underline-offset-4">All private tours</Link></li>
            <li><Link href="/" className="text-sky-200 underline underline-offset-4">Private transfers and booking</Link></li>
            <li><Link href="/leave-a-review" className="text-sky-200 underline underline-offset-4">Leave a review after your trip</Link></li>
          </ul>
          <p className="mt-8 text-sm text-slate-300">Santiago Valparaíso Transfer · Chile · +56 9 3236 0009</p>
        </div>
      </footer>
    </main>
  );
}
