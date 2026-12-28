"use client";

import { useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { buildReviewMessage, reviewRoutes } from "../lib/reviews";
import { whatsappUrl } from "../lib/transfer-routes";

const inputStyle = "mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-blue-600 focus:outline-2 focus:outline-blue-600";

export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const message = buildReviewMessage({
        displayName: String(form.get("displayName") || ""),
        country: String(form.get("country") || ""),
        tripDate: String(form.get("tripDate") || ""),
        route: String(form.get("route") || ""),
        rating,
        comment,
        confirmedAndConsented: form.get("consent") === "yes",
      });
      // The passenger chooses to send the prefilled message in WhatsApp;
      // the website does not transmit or store a review automatically.
      window.location.assign(whatsappUrl(message, "customer-review"));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please check your details and try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
      <fieldset>
        <legend className="font-semibold text-slate-900">Overall rating</legend>
        <div className="mt-3 grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((value) => (
            <label key={value} className="cursor-pointer">
              <input className="peer sr-only" type="radio" name="rating" value={value} checked={rating === value} onChange={() => setRating(value)} required aria-label={value + (value === 1 ? " star" : " stars")} />
              <span className={"flex min-h-14 flex-col items-center justify-center rounded-xl border text-xs font-semibold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-600 " + (rating === value ? "border-blue-700 bg-blue-50 text-blue-800" : "border-slate-300 text-slate-600 hover:bg-slate-50")}>
                <span aria-hidden="true" className={"text-2xl leading-tight " + (rating >= value ? "text-amber-500" : "text-slate-300")}>★</span>{value}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-slate-500">1 = Poor · 5 = Excellent</p>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Name to display
          <input type="text" name="displayName" className={inputStyle} maxLength={60} required placeholder="First name + initial" autoComplete="off" />
        </label>
        <label className="text-sm font-semibold">Country (optional)
          <input type="text" name="country" className={inputStyle} maxLength={70} placeholder="Your country" autoComplete="country-name" />
        </label>
      </div>
      <label className="block text-sm font-semibold">Your experience
        <textarea name="comment" className={inputStyle + " min-h-32 resize-y"} value={comment} onChange={(event) => setComment(event.target.value)} minLength={5} maxLength={800} required placeholder="How was your trip? Please share your honest experience." />
        <span className="mt-1 block text-right text-xs font-normal text-slate-500">{comment.length}/800</span>
      </label>
      <fieldset className="rounded-xl bg-slate-50 p-4">
        <legend className="px-2 text-sm font-semibold">Private trip details</legend>
        <p className="mb-3 text-sm text-slate-600">These details help us verify your trip and are not published.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">Trip date
            <input type="date" name="tripDate" required className={inputStyle} />
          </label>
          <label className="text-sm font-semibold">Trip or tour
            <select name="route" defaultValue="" required className={inputStyle}>
              <option value="" disabled>Select your trip</option>
              {reviewRoutes.map((route) => <option key={route} value={route}>{route}</option>)}
            </select>
          </label>
        </div>
      </fieldset>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 size-5 shrink-0 accent-green-700" />
        <span>I confirm that I completed this transfer or tour and agree that my display name, country (if provided), rating and review may be published after verification.</span>
      </label>
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 font-bold text-white hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700">
        <FaWhatsapp aria-hidden="true" size={22} /> Continue to WhatsApp
      </button>
      <p className="text-center text-xs leading-relaxed text-slate-600">WhatsApp opens with your review ready to send. You must press Send in WhatsApp. Reviews are not automatically published. Please do not include phone numbers, addresses or other private information in your public review.</p>
    </form>
  );
}
