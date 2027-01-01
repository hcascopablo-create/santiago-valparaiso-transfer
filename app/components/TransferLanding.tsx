import Link from "next/link";
import BrandLogo from "./BrandLogo";
import { FaWhatsapp } from "react-icons/fa";
import { routes, siteUrl, transferFareUsd, transferFareLabel, whatsappUrl, type TransferRoute } from "../lib/transfer-routes";

export default function TransferLanding({ route }: { route: TransferRoute }) {
  const bookingRoute = ({ "santiago-to-valparaiso":"santiago-valparaiso", "valparaiso-to-santiago":"valparaiso-santiago", "santiago-to-valparaiso-cruise-port":"santiago-port", "valparaiso-cruise-port-to-santiago":"port-santiago" } as Record<string,string>)[route.slug] || "other";
  const contact = whatsappUrl(route.message, route.slug);
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": siteUrl + "/" + route.slug + "#service",
    name: route.headline,
    description: route.description,
    serviceType: "Private pre-booked transportation",
    provider: { "@id": siteUrl + "/#organization" },
    areaServed: [{ "@type": "City", name: "Santiago" }, { "@type": "City", name: "Valparaíso" }],
    url: siteUrl + "/" + route.slug,
    offers: { "@type": "Offer", price: String(transferFareUsd), priceCurrency: "USD", url: siteUrl + "/" + route.slug },
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }} />
      <header className="border-b border-slate-200">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <BrandLogo />
          <a href={contact} target="_blank" rel="noopener noreferrer" data-svt-event="whatsapp_click" data-svt-source={route.slug} className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"><FaWhatsapp aria-hidden="true" /> Contact us</a>
        </nav>
      </header>
      <section className="relative bg-slate-900 bg-cover bg-center text-white" style={{ backgroundImage: "linear-gradient(90deg, rgba(15,23,42,.94), rgba(15,23,42,.66)), url('/hero.jpg')" }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[1.35fr_.65fr] lg:items-center lg:py-24">
          <div>
            <p className="mb-4 text-sm font-semibold tracking-widest uppercase text-sky-200">Private door-to-door transportation · Chile</p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">{route.headline}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-100">{route.intro}</p>
          </div>
          <aside className="rounded-3xl bg-white p-7 text-slate-900 shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-600">Published fare</p>
            <p className="mt-2 text-5xl font-bold text-blue-700">{transferFareLabel}</p>
            <p className="mt-1 text-sm text-slate-600">Per vehicle, not per passenger</p>
            <ul className="my-6 space-y-3 border-y border-slate-200 py-5 text-sm font-medium">
              <li>Up to 4 passengers</li>
              <li>Up to 4 suitcases</li>
              <li>Private vehicle for your group</li>
              <li>24/7 by advance reservation</li>
            </ul>
            <Link href={"/?route="+bookingRoute+"#book-transfer"} className="flex min-h-12 items-center justify-center rounded-xl bg-teal-800 px-4 py-4 text-center font-bold text-white">Request your transfer</Link>
            <a href={contact} target="_blank" rel="noopener noreferrer" data-svt-event="whatsapp_click" data-svt-source={route.slug} className="flex min-h-12 items-center justify-center gap-2 rounded-xl mt-3 border border-green-700 bg-white px-4 py-3 text-center font-semibold text-green-800 hover:bg-green-50"><FaWhatsapp aria-hidden="true" size={23} /> Ask on WhatsApp</a>
            <p className="mt-3 text-center text-xs text-slate-600">Your reservation is confirmed directly with us.</p>
          </aside>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <h2 className="text-3xl font-bold">How to arrange your transfer</h2>
        <ol className="mt-7 grid gap-5 md:grid-cols-3">
          {route.steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-slate-200 p-6">
              <span className="text-sm font-bold text-blue-700">Step {index + 1}</span>
              <h3 className="mb-3 mt-3 text-xl font-bold">{step.title}</h3>
              <p className="leading-relaxed text-slate-700">{step.text}</p>
            </li>
          ))}
        </ol>
        {route.planningReference && (
          <p className="mt-6 text-sm leading-relaxed text-slate-600">
            Check the <a href={route.planningReference.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-700 underline underline-offset-4">{route.planningReference.label}</a> as a planning reference, and follow your cruise line&apos;s latest boarding instructions.
          </p>
        )}
      </section>
      <section className="bg-slate-50 px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold">Frequently asked questions</h2>
          <dl className="mt-7 divide-y divide-slate-200">
            {route.questions.map((faq) => (
              <div key={faq.question} className="py-5">
                <dt className="text-lg font-semibold">{faq.question}</dt>
                <dd className="mt-2 leading-relaxed text-slate-700">{faq.answer}</dd>
              </div>
            ))}
          </dl>
          <a href={contact} target="_blank" rel="noopener noreferrer" data-svt-event="whatsapp_click" data-svt-source={route.slug} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-4 font-bold text-white hover:bg-green-800"><FaWhatsapp aria-hidden="true" /> Ask about your transfer</a>
        </div>
      </section>
      <footer className="bg-slate-900 px-6 py-10 text-white">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-xl font-bold">Other private transfer options</h2>
          <ul className="space-y-3">
            {routes.filter((other) => other.slug !== route.slug).map((other) => (
              <li key={other.slug}><Link href={"/" + other.slug} className="text-sky-200 underline underline-offset-4">{other.label}</Link></li>
            ))}
            <li><Link href="/" className="text-sky-200 underline underline-offset-4">Main page and reservation form</Link></li>
            <li><Link href="/private-tours" className="text-sky-200 underline underline-offset-4">Private day tours in Central Chile</Link></li>
            <li><Link href="/leave-a-review" className="text-sky-200 underline underline-offset-4">Leave a review after your transfer</Link></li>
          </ul>
          <p className="mt-8 text-sm text-slate-300">Santiago Valparaíso Transfer · Chile · +56 9 3236 0009</p>
        </div>
      </footer>
    </main>
  );
}
