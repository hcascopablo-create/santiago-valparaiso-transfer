

"use client";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import BrandLogo from "./components/BrandLogo";
import AirportOverview from "./components/AirportOverview";
import CustomerReviews from "./components/CustomerReviews";
import TourOverview from "./components/TourOverview";
import { routes, transferFareLabel, whatsappUrl } from "./lib/transfer-routes";


import CentralBookingForm from "./components/CentralBookingForm";

export default function Home() {
const quickContact = whatsappUrl("Hello! I would like to ask about a private transfer in Chile.", "home quick contact");
  return (
    <main>
      

      <section
        className="relative min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: "url('/hero.jpg')",
        }}
      >
      
       <div className="absolute inset-0 bg-black/40"></div>

        {/* HEADER */}

        <header className="relative z-20">
          <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">

            <BrandLogo prominent />

           
          </div>
        </header>

        {/* CONTENT */}

        <div className="relative z-10 max-w-7xl mx-auto px-8 py-16">

          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* LEFT SIDE */}

            <div className="pt-12">

              <p className="uppercase tracking-widest text-white font-bold">
                Private Transfer
              </p>

      <h1 className="mt-4 text-4xl md:text-7xl font-bold text-white leading-tight">
  Private Transfers
  <br />
  Santiago &amp;
  <br />
  Valparaíso
</h1>



              <p className="mt-8 text-xl text-white max-w-xl">
                Private door-to-door transportation between
Santiago, Valparaíso and Viña del Mar.

Fixed price. Up to 4 passengers.
Available 24/7.
              </p>
              <Link href="/airport-transfers" className="mt-5 mr-3 inline-flex items-center rounded-xl border border-teal-100 bg-teal-800 px-5 py-3 font-bold text-white hover:bg-teal-900">Airport transfers from USD 45</Link>
              <Link href="/private-tours" className="mt-5 inline-flex items-center rounded-xl border border-white/70 bg-slate-900/55 px-5 py-3 font-semibold text-white hover:bg-slate-900">Explore private day tours in Chile</Link>

              <div className="mt-12 grid grid-cols-2 gap-6 max-w-lg">

                <div>
                  <p className="text-white">Private Vehicle</p>
                </div>

                <div>
                  <p className="text-white">24/7 Service</p>
                </div>

                <div>
                  <p className="text-white">4 Passengers</p>
                </div>

                <div>
                  <p className="text-white">4 Suitcases</p>
                </div>

              </div>

            </div>

            {/* BOOKING CARD */}

            <div className="w-full max-w-lg mx-auto lg:ml-auto"><CentralBookingForm /></div>

          </div>

        </div>

      </section>
      <footer className="bg-slate-900 text-white py-16">
  <div className="max-w-7xl mx-auto px-8">

    <div className="grid md:grid-cols-3 gap-10">

      <div>
        <h3 className="font-bold text-xl mb-4">
          Santiago Valparaíso Transfer
        </h3>

        <p className="text-gray-300">
          Private transportation between
          Santiago and Valparaíso, plus airport transfers and private tours.
        </p>
      </div>

      <div>
  <h3 className="font-bold mb-4">
    Service
  </h3>

  <ul className="space-y-2 text-gray-300">
    <li>Santiago → Valparaíso</li>
    <li>Valparaíso → Santiago</li>
    <li>24/7 Availability</li>
    <li>Private Transfer</li>
  </ul>

  <div className="mt-10">
    <p className="text-sm font-semibold text-gray-300">Santiago ↔ Valparaíso · one way</p>
    <p className="text-5xl font-bold text-white">
      {transferFareLabel}
    </p>

    <div className="mt-6 flex justify-center gap-6 text-gray-300 text-sm">
      <span>✓ Secure Booking</span>
      <span>✓ 24/7 Support</span>
      <span>✓ Fixed Price</span>
    </div>

    <p className="text-white mt-2">
      Fixed price per vehicle
    </p>
  </div>
</div>

      <div>
        <h3 className="font-bold mb-4">
          Contact
        </h3>

        <p>WhatsApp</p>
        <p>+56 9 3236 0009</p>
      </div>

    </div>

  </div>
  <section className="bg-white py-20">
  <div className="max-w-7xl mx-auto px-8">

    <div className="text-center mb-12">
  <div className="text-center mb-12">
  <h2 className="text-4xl font-bold text-slate-900">
  Why Choose Us?
</h2>
</div>
    </div>

    <div className="grid md:grid-cols-4 gap-8 text-blue-700">

      <div className="text-center">
        <h3 className="font-bold text-xl mb-3 text-blue-700">
          Fixed Price
        </h3>
        <p>
          {transferFareLabel} per vehicle on the published city-to-city route. Airport transfer fares are listed separately.
        </p>
      </div>

      <div className="text-center">
        <h3 className="font-bold text-xl mb-3 text-blue-700">
          Door to Door
        </h3>
        <p>
          Pickup from any hotel or Airbnb in Santiago.
        </p>
      </div>

      <div className="text-center">
        <h3 className="font-bold text-xl mb-3 text-blue-700">
          Private Service
        </h3>
        <p>
          Exclusive vehicle for your group only.
        </p>
      </div>

      <div className="text-center">
        <h3 className="font-bold text-xl mb-3">
          Available 24/7
        </h3>
        <p>
          Day and night transfers every day.
        </p>
      </div>

    </div>

  </div>
</section>


<section id="popular-routes" className="bg-slate-50 py-20 text-slate-900">
  <div className="max-w-6xl mx-auto px-8">

    <h2 className="text-4xl font-bold text-center mb-12">
      Popular Routes
    </h2>

    <div className="grid md:grid-cols-2 gap-6">
      {routes.map((item) => (
        <Link key={item.slug} href={"/" + item.slug} className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm hover:border-blue-600 hover:shadow-md">
          <h3 className="text-xl font-bold">{item.label}</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
          <span className="mt-4 inline-block font-semibold text-blue-700">Transfer details &amp; booking</span>
        </Link>
      ))}
    </div>
  </div>
</section>

<AirportOverview />
<TourOverview />
<CustomerReviews />
</footer>

<a
  href={quickContact}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Ask about a transfer on WhatsApp"
  data-svt-event="whatsapp_click"
  data-svt-source="home-floating"
  className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full shadow-xl flex items-center justify-center z-50"
>
  <FaWhatsapp size={34} />
</a>
    </main>
  );
}