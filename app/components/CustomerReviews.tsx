import Link from "next/link";
import { publishedReviews } from "../lib/reviews";

export default function CustomerReviews() {
  return (
    <section id="customer-reviews" className="bg-slate-100 py-16 text-slate-900">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Customer reviews</h2>
            <p className="mt-2 text-slate-600">Feedback from passengers who have completed a private transfer.</p>
          </div>
          <Link href="/leave-a-review" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-slate-900 px-6 py-3 font-bold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
            Leave a review
          </Link>
        </div>
        {publishedReviews.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {publishedReviews.map((review) => (
              <article key={review.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p aria-label={review.rating + " out of 5 stars"} className="text-xl tracking-wide text-amber-600">
                  {"★".repeat(review.rating)}<span className="text-slate-300">{"★".repeat(5 - review.rating)}</span>
                </p>
                <p className="mt-3 whitespace-pre-wrap break-words leading-relaxed text-slate-700">{review.comment}</p>
                <p className="mt-5 font-bold">{review.displayName}{review.country ? " · " + review.country : ""}</p>
                <p className="mt-1 text-xs font-semibold text-green-800">Verified transfer</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <p className="font-semibold">No verified reviews published yet.</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">If you have travelled with us, we welcome your honest feedback. Reviews are checked against completed transfers before publication.</p>
          </div>
        )}
      </div>
    </section>
  );
}
