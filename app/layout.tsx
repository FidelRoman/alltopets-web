import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BIZ } from "@/lib/info";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://alltopets-web.vercel.app";
const title = "Veterinaria Alltopets · Breña, Lima";
const description =
  "Veterinaria Alltopets en Breña, Lima. Consultas, vacunación, grooming y más para tu mascota. 4.6★ en Google (211 reseñas). Agenda por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ["veterinaria Breña", "veterinaria Lima", "Alltopets", "veterinario Breña", "mascotas Lima"],
  openGraph: { title, description, type: "website", locale: "es_PE", siteName: BIZ.name },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0f2a27", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: BIZ.name,
  telephone: BIZ.phoneTel,
  address: {
    "@type": "PostalAddress",
    streetAddress: BIZ.street,
    addressLocality: BIZ.locality,
    addressRegion: "Lima",
    addressCountry: BIZ.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: BIZ.lat, longitude: BIZ.lng },
  hasMap: BIZ.maps,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BIZ.rating,
    reviewCount: BIZ.reviews,
    bestRating: 5,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-dvh antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
