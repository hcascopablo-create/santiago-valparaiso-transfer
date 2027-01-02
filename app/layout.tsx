
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AnalyticsConsent from "./components/AnalyticsConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://santiagovalparaisotransfer.cl"
  ),

  title:
    "Santiago Valparaíso Transfer | Private Transfers & Tours",

  description:
    "Private transfers in Chile: Santiago, Valparaíso, Viña del Mar and SCL airport. Cruise port rides and private tours. Up to 4 passengers. Request via WhatsApp.",

  applicationName: "Santiago Valparaiso Transfer",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title:
      "Santiago Valparaiso Transfer | Private Transportation in Chile",
    description:
      "Private transfers between Santiago, Valparaiso and Viña del Mar. Comfortable door-to-door transportation for international travelers.",
    url: "https://santiagovalparaisotransfer.cl/",
    siteName: "Santiago Valparaiso Transfer",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/hero.jpg",
        alt: "Santiago Valparaiso Transfer Chile",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Santiago Valparaiso Transfer",
    description:
      "Book your private transfer between Santiago, Valparaiso and Viña del Mar, Chile.",
    images: ["/hero.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id":
        "https://santiagovalparaisotransfer.cl/#organization",
      name: "Santiago Valparaiso Transfer",
      alternateName: "Santiago Valparaíso Transfer",
      telephone: "+56932360009",
      email: "reservas@santiagovalparaisotransfer.cl",
      url: "https://santiagovalparaisotransfer.cl/",
      logo: "https://santiagovalparaisotransfer.cl/logo-mark.png",
      description:
        "Private transportation service in Chile specializing in pre-booked airport transfers, city-to-city rides between Santiago, Valparaíso and Viña del Mar, and private tours.",
    },
    {
      "@type": "WebSite",
      "@id":
        "https://santiagovalparaisotransfer.cl/#website",
      url: "https://santiagovalparaisotransfer.cl/",
      name: "Santiago Valparaiso Transfer",
      inLanguage: "en",
      publisher: {
        "@id":
          "https://santiagovalparaisotransfer.cl/#organization",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://santiagovalparaisotransfer.cl/#service",
      name: "Private Transfer Santiago and Valparaiso",
      serviceType: "Private pre-booked transportation",
      description:
        "Private door-to-door transfers between Santiago, Valparaiso and Viña del Mar for travelers visiting Chile.",
      provider: {
        "@id":
          "https://santiagovalparaisotransfer.cl/#organization",
      },
      areaServed: [
        {
          "@type": "City",
          name: "Santiago",
          containedInPlace: {
            "@type": "Country",
            name: "Chile",
          },
        },
        {
          "@type": "City",
          name: "Valparaiso",
          containedInPlace: {
            "@type": "Country",
            name: "Chile",
          },
        },
        {
          "@type": "City",
          name: "Viña del Mar",
          containedInPlace: {
            "@type": "Country",
            name: "Chile",
          },
        },
      ],
      url: "https://santiagovalparaisotransfer.cl/",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
