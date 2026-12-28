import type { Metadata } from "next";
import Link from "next/link";
import ReviewForm from "../components/ReviewForm";

export const metadata: Metadata = {
  title: "Leave a customer review | Santiago Valparaiso Transfer",
  description: "Share feedback after your completed private transfer or tour with Santiago Valparaiso Transfer.",
  alternates: { canonical: "/leave-a-review" },
  robots: { index: false, follow: true },
};

export default function LeaveAReviewPage() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="text-lg font-bold">Santiago Valparaiso Transfer</Link>
          <Link href="/#customer-reviews" className="text-sm font-semibold text-blue-700 underline underline-offset-4">Back to customer reviews</Link>
        </nav>
      </header>
      <div className="mx-auto max-w-2xl px-5 py-10 md:py-16">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">How was your trip?</h1>
        <p className="mb-7 mt-3 leading-relaxed text-slate-600">Have you already travelled with us? Share your honest experience to help other travelers plan their trip.</p>
        <ReviewForm />
      </div>
    </main>
  );
}
