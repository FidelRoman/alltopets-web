import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BIZ, SITE_URL } from "@/lib/info";
import { MotionProvider } from "@/components/MotionProvider";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });

const title = "Veterinaria Alltopets · Veterinaria en Breña, Lima";
const description =
  "Veterinaria Alltopets en Breña, Lima: consultas, vacunación, desparasitación, grooming y más para perros y gatos. 4.6★ en Google (211 reseñas). Agenda por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: BIZ.name,
  keywords: ["veterinaria Breña", "veterinaria Lima", "Alltopets", "veterinario Breña", "veterinaria gatos Lima", "grooming Breña"],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", locale: "es_PE", siteName: BIZ.name },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0d2522", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  "@id": `${SITE_URL}/#veterinaria`,
  name: BIZ.name,
  url: SITE_URL,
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
    worstRating: 1,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
