import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "MustDone Auto — China Car Export & Sourcing Specialists",
  description: "Direct from Chinese factories to Africa. We source, inspect, document, and export quality vehicles. Track your container, browse inventory, get a quote today.",
  keywords: ["car export China", "buy car from China", "Jetour export", "car sourcing Africa", "MustDone Auto"],
  openGraph: {
    title: "MustDone Auto — China Car Export & Sourcing",
    description: "Direct factory sourcing, quality inspection, full documentation, global shipping. Track your container in real-time.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-slate-900 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
    </html>
  );
}
