import type { Metadata } from "next";
import { Suspense } from "react";
import { Manrope } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/features/store/store-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const SITE_URL = "https://gmg-communication.vercel.app";
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
<<<<<<< HEAD
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GMG Store | Buy Smartphones & Accessories Online in Pakistan",
    template: "%s | GMG Store",
  },
  description:
    "Shop smartphones and mobile accessories online at GMG Store Pakistan. Explore Apple, Samsung, Google Pixel, OnePlus and more, compare products and order online.",
  applicationName: "GMG Store",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "GMG Store",
    title: "GMG Store | Buy Smartphones & Accessories Online in Pakistan",
    description:
      "Explore smartphones and mobile accessories from leading brands at GMG Store Pakistan.",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: "GMG Store | Smartphones & Accessories in Pakistan",
    description: "Shop smartphones and mobile accessories online at GMG Store Pakistan.",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "GMG Store",
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "GMG Store",
      url: SITE_URL,
      inLanguage: "en-PK",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
=======
  title: { default: "GMG Store — Smartphones & Accessories", template: "%s | GMG Store" },
  description: "Shop the latest smartphones and accessories at competitive prices.",
  verification: {
    google: "szYeFUAoKFMhCpkXTJRVlPFU5M4QE3XdHw1U6Vv2tEU",
  },
>>>>>>> 2f4f861 (Update contact details)
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK" className={manrope.variable}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
        />
        <StoreProvider>
          <Suspense fallback={<div className="h-16 border-b border-line" />}>
            <Navbar />
          </Suspense>
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
