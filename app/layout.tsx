import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import { CONFIG } from "@/lib/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const SITE_URL = `https://${CONFIG.domain}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${CONFIG.brand} — ${CONFIG.tagline}`,
    template: `%s | ${CONFIG.brand}`,
  },
  description:
    "Direct from Chinese factories to Africa. We source, inspect, document, and export quality vehicles — Jetour, BYD, Chery, Geely and more. Track your container, browse inventory, get a quote today.",
  keywords: [
    "car export China",
    "buy car from China",
    "Jetour export",
    "Jetour T2",
    "Jetour G700",
    "Chinese car export",
    "car sourcing Africa",
    "China car dealer",
    "BYD export",
    "Chery export",
    "Geely export",
    "MustDone Auto",
    "car import Ghana",
    "car import Nigeria",
    "container tracking cars",
  ],
  authors: [{ name: CONFIG.brand }],
  creator: CONFIG.brand,
  publisher: CONFIG.brand,
  applicationName: CONFIG.brand,
  category: "automotive",
  openGraph: {
    title: `${CONFIG.brand} — ${CONFIG.tagline}`,
    description:
      "Direct factory sourcing, quality inspection, full documentation, global shipping. Track your container in real-time.",
    url: SITE_URL,
    siteName: CONFIG.brand,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/hero-t2.webp",
        width: 1200,
        height: 630,
        alt: `${CONFIG.brand} — Chinese car export to Africa`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CONFIG.brand} — ${CONFIG.tagline}`,
    description:
      "Direct factory sourcing, quality inspection, full documentation, global shipping from China to Africa.",
    images: ["/images/hero-t2.webp"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

// Structured data — Organization + LocalBusiness (Ghana office) + WebSite.
// Rendered server-side as a JSON-LD script in <body>.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: CONFIG.brand,
      url: SITE_URL,
      logo: `${SITE_URL}/images/hero-t2.webp`,
      image: `${SITE_URL}/images/hero-t2.webp`,
      description: `${CONFIG.brand} — ${CONFIG.tagline}. Direct from Chinese factories to Africa.`,
      email: CONFIG.email,
      knowsAbout: [
        "Chinese car export",
        "vehicle sourcing",
        "container shipping",
        "Jetour vehicles",
        "vehicle inspection",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: `+${CONFIG.whatsappRaw}`,
          contactType: "sales",
          areaServed: ["CN", "GH", "NG", "Africa"],
          availableLanguage: ["English", "Chinese"],
        },
      ],
      sameAs: [],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: CONFIG.ghanaOffice.name,
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      image: `${SITE_URL}/images/hero-t2.webp`,
      url: SITE_URL,
      telephone: CONFIG.ghanaOffice.phone,
      email: CONFIG.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Accra",
        addressRegion: "Greater Accra",
        addressCountry: "GH",
      },
      areaServed: { "@type": "Country", name: "Ghana" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        name: CONFIG.ghanaOffice.contact,
        telephone: CONFIG.ghanaOffice.phone,
        availableLanguage: ["English"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: CONFIG.brand,
      description: CONFIG.tagline,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-slate-900 min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
