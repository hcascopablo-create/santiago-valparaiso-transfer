"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_KEY, GA_ID, contactEvent, isProduction, publicPage, referralOrigin } from "../lib/analytics";

type Choice = "accepted" | "declined" | "unknown";
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-Z2HMZ61ZD9"?: boolean;
};

const CHANGE_EVENT = "svt-analytics-preference";
const OFF = {
  analytics_storage: "denied", ad_storage: "denied",
  ad_user_data: "denied", ad_personalization: "denied",
};
const ON = { ...OFF, analytics_storage: "granted" };
let memoryChoice: Choice = "unknown";
let initialized = false;

function getChoice(): Choice {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    if (value === "accepted" || value === "declined") return value;
  } catch { /* The choice can still be applied during this visit. */ }
  return memoryChoice;
}
const serverChoice = (): Choice => "unknown";
function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function stopAnalytics() {
  const w = window as AnalyticsWindow;
  w[`ga-disable-${GA_ID}`] = true;
  if (initialized) w.gtag?.("consent", "update", OFF);
  // Remove GA cookies for this site; keep the privacy preference itself.
  // Account for host-only and parent-domain cookies used by GA.
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      document.cookie = `${name}=; Max-Age=0; path=/; domain=.santiagovalparaisotransfer.cl`;
    }
  }
}

function choose(value: Choice) {
  memoryChoice = value;
  try { window.localStorage.setItem(CONSENT_KEY, value); } catch {}
  if (value !== "accepted") stopAnalytics();
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function startAnalytics(page: NonNullable<ReturnType<typeof publicPage>>, pageReferrer: string) {
  const w = window as AnalyticsWindow;
  w[`ga-disable-${GA_ID}`] = false;
  if (!initialized) {
    initialized = true;
    w.dataLayer = w.dataLayer || [];
    // Google's tag reads the arguments object from dataLayer.
    // eslint-disable-next-line prefer-rest-params -- Google tag expects an arguments object.
    w.gtag = function () { w.dataLayer?.push(arguments); };
    w.gtag("consent", "default", OFF);
    w.gtag("consent", "update", ON);
    w.gtag("js", new Date());
    w.gtag("set", { ...page, page_referrer: pageReferrer, allow_google_signals: false, allow_ad_personalization_signals: false });
    w.gtag("config", GA_ID, {
      send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);
  } else {
    w.gtag?.("consent", "update", ON);
  }
  w.gtag?.("set", { ...page, page_referrer: pageReferrer });
  w.gtag?.("event", "page_view", { ...page, page_referrer: pageReferrer, send_to: GA_ID });
}

export default function AnalyticsConsent() {
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribe, getChoice, serverChoice);
  const [open, setOpen] = useState(false);
  const lastPage = useRef<string | null>(null);
  const lastReferrer = useRef("");

  useEffect(() => {
    const page = publicPage(pathname);
    if (choice !== "accepted" || !isProduction(window.location.hostname)) {
      stopAnalytics();
      lastPage.current = null;
      lastReferrer.current = "";
      return;
    }
    if (!page) {
      // Do not measure private, unlisted or payment-related routes.
      const w = window as AnalyticsWindow;
      w[`ga-disable-${GA_ID}`] = true;
      lastPage.current = null;
      lastReferrer.current = "";
      return;
    }
    if (lastPage.current === page.page_location) return;
    const referrer = lastPage.current || referralOrigin(document.referrer);
    startAnalytics(page, referrer);
    lastPage.current = page.page_location;
    lastReferrer.current = referrer;
  }, [choice, pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (getChoice() !== "accepted" || !isProduction(window.location.hostname)) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest<HTMLAnchorElement>('a[data-svt-event="whatsapp_click"]');
      if (!anchor) return;
      // Read only the fixed application label and host, never the WhatsApp
      // message, form values, query string or the full link URL.
      const data = contactEvent(window.location.pathname, anchor.dataset.svtSource, anchor.hostname);
      const w = window as AnalyticsWindow;
      if (!data || w[`ga-disable-${GA_ID}`] || !initialized) return;
      w.gtag?.("event", "whatsapp_click", { ...data, page_referrer: lastReferrer.current, send_to: GA_ID });
    }
    function received() {
      const w = window as AnalyticsWindow;
      if (getChoice() !== "accepted" || !isProduction(window.location.hostname) || !initialized || w[`ga-disable-${GA_ID}`]) return;
      const page = publicPage(window.location.pathname);
      if (page) w.gtag?.("event", "transfer_request_received", { ...page, send_to: GA_ID });
    }
    window.addEventListener("svt-request-received", received);
    document.addEventListener("click", onClick, true);
    return () => { window.removeEventListener("svt-request-received", received); document.removeEventListener("click", onClick, true); };
  }, []);

  const showPanel = open || choice === "unknown";
  return (
    <aside aria-label="Analytics privacy preferences" className="fixed bottom-3 left-3 z-[60] max-w-[calc(100%-6rem)] sm:bottom-5 sm:left-5 sm:max-w-sm">
      {showPanel ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 shadow-lg">
          <p className="font-semibold text-slate-900">Optional website analytics</p>
          <p className="mt-1 leading-relaxed">We use Google Analytics, if you agree, to measure page visits, transfer requests received and clicks on WhatsApp buttons. Your booking details are not sent to Analytics. You can change your choice at any time.</p>
          <p className="mt-2 text-xs"><a className="underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses data</a></p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 font-semibold hover:bg-slate-100" onClick={() => { choose("declined"); setOpen(false); }}>Reject</button>
            <button type="button" className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 font-semibold hover:bg-slate-100" onClick={() => { choose("accepted"); setOpen(false); }}>Accept</button>
          </div>
        </div>
      ) : (
        <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-100" onClick={() => setOpen(true)}>Privacy choices</button>
      )}
    </aside>
  );
}
