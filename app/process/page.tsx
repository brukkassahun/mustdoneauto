"use client";

import { useState } from "react";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProcessTimeline, { PROCESS_STEPS } from "@/components/ProcessTimeline";
import { CONFIG } from "@/lib/config";

// Expanded detail for each of the 7 PROCESS_STEPS.
// Keys map 1:1 to PROCESS_STEPS order (index + 1).
const STEP_DETAILS: Record<
  number,
  {
    summary: string;
    points: string[];
    note?: string;
  }
> = {
  1: {
    summary:
      "Start by choosing the vehicle that fits your needs and budget. You can either pick directly from our current export-ready inventory or send us a specific request and we will source it from the factory.",
    points: [
      "Browse our live inventory of SUVs, sedans, trucks, and vans",
      "Request a specific make/model/year and we source it direct from the factory",
      "Receive detailed photos, full spec sheets, and transparent factory-direct pricing",
      "No commitment at this stage — explore options freely",
    ],
    note: "Tip: New Jetour and Toyota models are the most popular for the African market and ship fastest.",
  },
  2: {
    summary:
      "Once you have selected a vehicle, we prepare a detailed written quote. Everything is itemized — there are no hidden charges, ever.",
    points: [
      "Car price — negotiated factory-direct price in USD",
      "Shipping cost — container shipping from China to your destination port",
      "Documentation fees — export paperwork, certificates, and handling",
      "Service fees — inspection, loading, and MustDone Auto management fee",
    ],
    note: "Quotes are valid for 7 days. Shipping cost depends on the destination port and current freight rates.",
  },
  3: {
    summary:
      "After you approve the quote, payment is made by bank transfer (Telegraphic Transfer / T/T) to our verified business account. We confirm receipt and start processing immediately.",
    points: [
      "Bank transfer (T/T) to our verified company bank account",
      "Pro-forma invoice issued with full bank details and reference number",
      "We confirm receipt within 24 hours and send a payment confirmation receipt",
      "Processing begins the same day payment is confirmed",
    ],
    note: "Always use the bank details from your official pro-forma invoice. We will never ask you to wire money to a personal account.",
  },
  4: {
    summary:
      "We prepare the complete export document pack. This is the most important step for a smooth customs clearance on your end — our 100% document success rate speaks for itself.",
    points: [
      "Commercial Invoice",
      "Packing List",
      "Bill of Lading (B/L)",
      "Certificate of Origin",
      "Inspection Certificate (pre-shipment)",
      "Export License",
    ],
    note: "Originals are couriered to you; digital copies are sent by email and WhatsApp the moment they are ready.",
  },
  5: {
    summary:
      "Your vehicle is carefully loaded and secured inside a shipping container. The entire loading process is recorded on video so you can see exactly how your car was handled.",
    points: [
      "Vehicle inspected and photographed before loading",
      "Professional wheel chocks, straps, and braces secure the car in the container",
      "Full loading process recorded on video and shared with you",
      "Container sealed with a unique seal number for tamper-proof shipping",
    ],
    note: "Loading videos are published on our Loading Videos page — you can verify your shipment any time.",
  },
  6: {
    summary:
      "The sealed container ships out from the Chinese port. You receive a tracking number and get real-time status updates until the container arrives at your destination port.",
    points: [
      "Tracking number issued as soon as the vessel departs",
      "Real-time tracking via our Track Container page",
      "Status updates: Payment Confirmed → Documents Ready → Export Cleared → Shipped → Delivered",
      "We proactively message you at each milestone on WhatsApp",
    ],
    note: "Typical transit time is 7–10 days to West Africa (Lagos, Tema) and 20–28 days to East Africa (Mombasa, Dar es Salaam).",
  },
  7: {
    summary:
      "Your vehicle arrives at the destination port. We hand over the complete customs clearance document pack and coordinate with you for local pickup.",
    points: [
      "Full customs clearance document pack provided",
      "Bill of Lading endorsed and released to you",
      "Coordinate local pickup or onward transport from the port",
      "Local support available through our Ghana office for West African clients",
    ],
    note: "We stay with you until you have your vehicle in hand. Ghana-office clients get in-person assistance.",
  },
};

const FAQS = [
  {
    q: "What payment methods do you accept?",
    a: "We accept bank transfer (Telegraphic Transfer / T/T) in USD to our verified business bank account. A pro-forma invoice with full bank details is issued for every order. We do not currently accept credit cards or PayPal for vehicle purchases.",
  },
  {
    q: "How long does shipping take from China to my country?",
    a: "Transit time depends on your destination port. West Africa (Lagos, Tema) typically takes 7–10 days after the vessel departs. East Africa (Mombasa, Dar es Salaam) takes about 20–28 days. You receive a tracking number to monitor your shipment in real-time.",
  },
  {
    q: "How do you handle the export documents?",
    a: "We prepare the complete document pack — commercial invoice, packing list, bill of lading, certificate of origin, inspection certificate, and export license. Digital copies are emailed and sent on WhatsApp as soon as they are ready, and originals are couriered to you for customs clearance.",
  },
  {
    q: "Is there a warranty on the vehicles?",
    a: "Brand-new vehicles carry the original manufacturer warranty where applicable. For used vehicles, we provide a detailed 50-point inspection report and full service history before purchase. We strongly recommend reviewing the inspection report before payment.",
  },
  {
    q: "Who handles customs clearance at my port?",
    a: "We provide all the documents you need for customs clearance. You (or your appointed clearing agent) handle clearance at your local port. Our Ghana office can assist West African clients with local clearing agent recommendations.",
  },
];

export default function ProcessPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* ============================================ */}
      {/* HERO SECTION */}
      {/* ============================================ */}
      <section className="relative hero-gradient overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent" />
        <div className="container-max relative z-10 px-4 py-20 md:py-28">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/15 text-accent-light text-sm font-semibold mb-6">
              🚗 How It Works
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6">
              How It Works — <br />
              <span className="text-gradient">From Order to Delivery</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-2xl">
              A clear, transparent, 7-step process that takes you from selecting
              your vehicle to receiving it at your local port. No middlemen, no
              hidden fees, no guesswork — just factory-direct cars delivered to
              your destination.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${CONFIG.whatsappRaw}?text=Hi%20MustDone%20Auto,%20I%20want%20to%20start%20the%20order%20process`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white btn-accent px-8 py-4 rounded-xl text-white font-bold text-lg"
              >
                💬 Start on WhatsApp
              </a>
              <Link
                href="/quote"
                className="px-8 py-4 rounded-xl border border-border bg-card hover:border-accent transition-colors text-slate-900 font-bold text-lg"
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* PROCESS TIMELINE OVERVIEW */}
      {/* ============================================ */}
      <section className="section-pad bg-bg">
        <div className="container-max">
          <SectionHeading
            badge="The 7 Steps"
            title="From Order to Delivery in 7 Steps"
            subtitle="A transparent process from vehicle selection to arrival at your port."
          />
          <ProcessTimeline />
        </div>
      </section>

      {/* ============================================ */}
      {/* EXPANDED STEP DETAILS */}
      {/* ============================================ */}
      <section className="section-pad bg-card">
        <div className="container-max">
          <SectionHeading
            badge="Step by Step"
            title="Each Step in Detail"
            subtitle="Everything that happens at every stage of your order — with video explanations."
          />

          <div className="space-y-6">
            {PROCESS_STEPS.map((step, idx) => {
              const detail = STEP_DETAILS[idx + 1];
              return (
                <div
                  key={step.num}
                  className="bg-bg rounded-2xl border border-border overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                    {/* Left: step header */}
                    <div className="bg-gradient-to-br from-accent-dark/30 to-bg p-6 lg:p-8 border-b lg:border-b-0 lg:border-r border-border">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-3xl">
                          {step.icon}
                        </div>
                        <span className="text-4xl font-black text-slate-200">
                          {step.num}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    {/* Middle: detailed points */}
                    <div className="p-6 lg:p-8 lg:col-span-2">
                      <p className="text-slate-600 mb-5 leading-relaxed">
                        {detail.summary}
                      </p>
                      <ul className="space-y-3 mb-5">
                        {detail.points.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-slate-600"
                          >
                            <span className="text-accent-light mt-0.5 flex-shrink-0">
                              ✓
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      {detail.note && (
                        <div className="bg-gold/10 border border-gold/30 rounded-lg p-4 flex items-start gap-3">
                          <span className="text-gold text-lg flex-shrink-0">
                            ⚠
                          </span>
                          <p className="text-sm text-gold-light">
                            {detail.note}
                          </p>
                        </div>
                      )}

                      {/* Video explanation placeholder */}
                      <div className="mt-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                          Step Video Explanation
                        </p>
                        <div className="aspect-video bg-card rounded-xl border border-border flex flex-col items-center justify-center gap-3">
                          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                            <svg
                              className="w-8 h-8 text-accent-light"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                          <p className="text-sm text-slate-400">
                            Video coming soon for this step
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FULL PROCESS VIDEO */}
      {/* ============================================ */}
      <section className="section-pad bg-bg">
        <div className="container-max">
          <SectionHeading
            badge="Video Guide"
            title="Watch the Full Process"
            subtitle="A complete walkthrough of how your vehicle goes from order to delivery."
          />
          <div className="max-w-4xl mx-auto">
            <div className="aspect-video bg-card rounded-2xl border border-border overflow-hidden flex flex-col items-center justify-center gap-4 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-dark/10 to-bg" />
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full btn-accent flex items-center justify-center animate-pulse-glow">
                  <svg
                    className="w-10 h-10 text-slate-900"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div className="text-center">
                  <p className="text-slate-900 font-semibold text-lg">
                    Full Process Video
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    Coming soon — from factory floor to your port
                  </p>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-slate-400 mt-4">
              Want a personal walkthrough? Message us on WhatsApp and we&apos;ll
              send you a recorded video of the process.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FAQ SECTION */}
      {/* ============================================ */}
      <section className="section-pad bg-card">
        <div className="container-max">
          <SectionHeading
            badge="FAQ"
            title="Frequently Asked Questions"
            subtitle="Quick answers to the most common questions about our process."
          />
          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-bg rounded-xl border border-border overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-white/[0.02] transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-slate-900">{faq.q}</span>
                    <span
                      className={`text-accent-light text-xl flex-shrink-0 transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 -mt-1">
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <p className="text-slate-500 mb-4">Still have questions?</p>
            <a
              href={`https://wa.me/${CONFIG.whatsappRaw}?text=Hi%20MustDone%20Auto,%20I%20have%20a%20question%20about%20the%20order%20process`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white btn-accent px-8 py-3 rounded-xl text-white font-bold inline-block"
            >
              💬 Ask Us on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* CTA SECTION */}
      {/* ============================================ */}
      <section className="section-pad bg-gradient-to-br from-red-50 via-bg to-bg">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-slate-500 text-lg mb-8 max-w-2xl mx-auto">
            Send us a message or request a free quote. We respond within 24
            hours with everything you need to start your order.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={`https://wa.me/${CONFIG.whatsappRaw}?text=Hi%20MustDone%20Auto,%20I%20would%20like%20to%20start%20an%20order`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white btn-accent px-8 py-4 rounded-xl text-white font-bold text-lg"
            >
              💬 WhatsApp Us
            </a>
            <Link
              href="/quote"
              className="px-8 py-4 rounded-xl border border-border bg-card hover:border-accent transition-colors text-slate-900 font-bold text-lg"
            >
              📝 Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
