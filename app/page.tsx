

"use client";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import BrandLogo from "./components/BrandLogo";
import AirportOverview from "./components/AirportOverview";
import CustomerReviews from "./components/CustomerReviews";
import TourOverview from "./components/TourOverview";
import { routes, transferFareLabel, whatsappUrl } from "./lib/transfer-routes";


import { useState } from "react";

export default function Home() {
  const [pickup, setPickup] = useState("");
const [route, setRoute] = useState("Santiago → Valparaíso");
const [date, setDate] = useState("");
const [time, setTime] = useState("");
const [passengers, setPassengers] = useState("1");
const [suitcases, setSuitcases] = useState("1");
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [whatsapp, setWhatsapp] = useState("");
const whatsappMessage = encodeURIComponent(`
NEW BOOKING REQUEST

Name: ${name}

Pickup: ${pickup}

Route: ${route}

Date: ${date}

Time: ${time}

Passengers: ${passengers}

Suitcases: ${suitcases}

Email: ${email}

WhatsApp: ${whatsapp}

Source: website / home booking form
`);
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

            <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-md lg:max-w-lg mx-auto lg:ml-auto">

              <h3 className="text-2xl md:text-3xl font-bold mb-4">
  Book Your Transfer
</h3>

<p className="text-gray-500 mt-2 mb-8">
  Santiago ↔ Valparaíso • Private Service
</p>
<Link href="/airport-transfers" className="mb-5 flex min-h-11 items-center justify-center rounded-xl border border-teal-700 bg-teal-50 px-3 py-3 text-center text-sm font-semibold text-teal-900 hover:bg-teal-100">Arriving at or leaving from the airport? Book SCL transfer</Link>

              <div className="space-y-4">

                

 <input
  type="text"
  placeholder="Pickup Hotel / Airbnb"
  value={pickup}
  onChange={(e) => setPickup(e.target.value)}
  className="w-full border rounded-xl p-4"
/>

  <select
  value={route}
  onChange={(e) => setRoute(e.target.value)}
  className="w-full border rounded-xl p-4"
>
    <option>Santiago → Valparaíso</option>
    <option>Valparaíso → Santiago</option>
  </select>

 <input
  type="date"
  value={date}
  onChange={(e) => setDate(e.target.value)}
  className="w-full border border-gray-300 rounded-xl p-4"
/>

  <input
  type="time"
  value={time}
  onChange={(e) => setTime(e.target.value)}
  className="w-full border border-gray-300 rounded-xl p-4"
/>

  <div className="flex flex-col md:grid md:grid-cols-2 gap-4">

    <select
  value={passengers}
  onChange={(e) => setPassengers(e.target.value)}
  className="w-full h-14 border border-gray-300 rounded-xl px-4"
>
      <option>1 Passenger</option>
      <option>2 Passengers</option>
      <option>3 Passengers</option>
      <option>4 Passengers</option>
    </select>

    <select
  value={suitcases}
  onChange={(e) => setSuitcases(e.target.value)}
  className="w-full h-14 border border-gray-300 rounded-xl px-4"
>
      <option>1 Suitcase</option>
      <option>2 Suitcases</option>
      <option>3 Suitcases</option>
      <option>4 Suitcases</option>
    </select>

  </div>

<input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full border rounded-xl p-4"
/>

  <input
    type="email"
    placeholder="Email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    className="w-full border rounded-xl p-4"
  />

  <input
    type="text"
    placeholder="WhatsApp Number"
    value={whatsapp}
    onChange={(e) => setWhatsapp(e.target.value)}
    className="w-full border rounded-xl p-4"
  />

</div>

              <div className="mt-8 flex justify-between items-center">

                <div>
                  <p className="text-sm text-gray-500">
                    Fixed Price
                  </p>

                 <p className="text-6xl font-extrabold text-blue-700">
  {transferFareLabel}
</p>

<p className="text-sm text-gray-500">
  Per vehicle • Up to 4 passengers
</p>
                </div>

              </div>

              <a
  
  href={`https://wa.me/56932360009?text=${whatsappMessage}`}
  target="_blank"
  rel="noopener noreferrer"
  data-svt-event="whatsapp_click"
  data-svt-source="home-booking"
  className="block text-center w-full mt-6 bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold"
>
  Request Reservation
</a>
              <p className="mt-3 text-center text-sm text-slate-600">Prefer to ask first? <a href={quickContact} target="_blank" rel="noopener noreferrer" data-svt-event="whatsapp_click" data-svt-source="home-inquiry" className="font-semibold text-green-700 underline">Chat with us on WhatsApp</a></p>

            </div>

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

    <p className="mx-auto mb-7 max-w-3xl text-center leading-relaxed text-slate-700">Planning your journey after a cruise or between hotels? <Link href="/travel-guide/valparaiso-to-santiago" className="font-semibold text-blue-700 underline underline-offset-4">Compare ways to get from Valparaíso to Santiago</Link>, including buses, private rides, airport connections and luggage.</p>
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