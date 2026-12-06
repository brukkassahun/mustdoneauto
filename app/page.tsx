import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CarCard from "@/components/CarCard";
import ProcessTimeline from "@/components/ProcessTimeline";
import { CONFIG } from "@/lib/config";
import { DEMO_CARS, DEMO_ORDERS } from "@/lib/fallback-data";

const WHY_US = [
  { icon: "🏭", title: "Direct from Factory", desc: "We source vehicles directly from Chinese manufacturers. No middlemen, no markups, factory-direct pricing." },
  { icon: "🔍", title: "Full Inspection", desc: "Every vehicle undergoes a 50-point inspection before loading. You see what you get — we send photos and videos." },
  { icon: "📋", title: "Complete Documentation", desc: "We handle all export paperwork: invoices, bills of lading, certificates of origin, inspection certs." },
  { icon: "🚢", title: "Real-Time Tracking", desc: "Track your container from China to your port. Full transparency, no guesswork." },
  { icon: "📦", title: "Safe Container Loading", desc: "Professional loading with full video documentation. Your vehicle is secured and protected." },
  { icon: "🤝", title: "Trusted Partner", desc: "Ghana office for local support. We are with you from order to delivery and beyond." },
];

const STATS = [
  { value: "500+", label: "Cars Exported" },
  { value: "15+", label: "Countries Served" },
  { value: "100%", label: "Document Success" },
  { value: "7-10", label: "Days to West Africa" },
];

export default function HomePage() {
  return (
    <>
      {/* ============================================ */}
      {/* HERO SECTION */}
      {/* ============================================ */}
      <section className="relative hero-gradient overflow-hidden">
        {/* Background car image — Jetour T2 (Chinese brand SUV) */}
        <div className="absolute inset-0 opacity-40">
          <Image
            src="/images/hero-t2.webp"
            alt="Jetour T2 — Chinese SUV for export"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-transparent" />

        <div className="container-max relative z-10 px-4 py-20 md:py-32">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/15 text-accent-light text-sm font-semibold mb-6 animate-fade-in">
              🚗 China → Africa Car Export
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-6 animate-slide-up">
              Source Quality Cars <br />
              <span className="text-gradient">Direct from China</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl">
              We handle everything: sourcing, inspection, documentation, and shipping.
              Track your container in real-time. Factory-direct pricing for the African market.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/inventory" className="text-white btn-accent px-8 py-4 rounded-xl text-white font-bold text-lg">
                Browse Inventory →
              </Link>
              <Link href="/quote" className="px-8 py-4 rounded-xl border border-border bg-card hover:border-accent transition-colors text-slate-900 font-bold text-lg">
                Get a Quote
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-black text-accent-light">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* WHY US SECTION */}
      {/* ============================================ */}
      <section className="section-pad bg-bg">
        <div className="container-max">
          <SectionHeading
            badge="Why Choose Us"
            title="The MustDone Auto Advantage"
            subtitle="We make car export from China simple, transparent, and reliable."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_US.map((item) => (
              <div key={item.title} className="bg-card rounded-xl border border-border p-6 card-hover">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-accent-dark/20 flex items-center justify-center text-3xl mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* HOW IT WORKS / PROCESS */}
      {/* ============================================ */}
      <section className="section-pad bg-card">
        <div className="container-max">
          <SectionHeading
            badge="How It Works"
            title="From Order to Delivery in 7 Steps"
            subtitle="A transparent process from vehicle selection to arrival at your port."
          />
          <ProcessTimeline />
          <div className="text-center mt-10">
            <Link href="/process" className="text-white btn-accent px-8 py-3 rounded-xl text-white font-bold inline-block">
              See Full Process with Video →
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* RECENT ORDERS */}
      {/* ============================================ */}
      <section className="section-pad bg-bg">
        <div className="container-max">
          <SectionHeading
            badge="Recent Orders"
            title="Latest Shipments"
            subtitle="Real orders being processed and shipped right now."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEMO_ORDERS.map((order) => {
              const car = DEMO_CARS.find(c => c.id === order.car_id);
              const statusColor: Record<string, string> = {
                pending: "bg-gray-600",
                paid: "bg-yellow-600",
                preparing_docs: "bg-blue-600",
                exported: "bg-green-600",
                shipped: "bg-purple-600",
                delivered: "bg-accent",
              };
              return (
                <div key={order.id} className="bg-card rounded-xl border border-border p-5 flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    {car && (
                      <Image src={car.thumbnail} alt={car.model} width={80} height={80} className="object-cover w-full h-full" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-slate-900">{order.id}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs text-slate-900 ${statusColor[order.status]}`}>
                        {order.status.replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500">{order.client_name}</p>
                    {order.container_number && (
                      <p className="text-xs text-slate-400 mt-1">Container: {order.container_number}</p>
                    )}
                  </div>
                  <Link href="/track" className="text-accent-light text-sm font-semibold whitespace-nowrap">
                    Track →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FEATURED INVENTORY */}
      {/* ============================================ */}
      <section className="section-pad bg-card">
        <div className="container-max">
          <SectionHeading
            badge="Featured Vehicles"
            title="Available Now"
            subtitle="Browse our current inventory of export-ready vehicles."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEMO_CARS.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/inventory" className="text-white btn-accent px-8 py-3 rounded-xl text-white font-bold inline-block">
              View Full Inventory →
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* TRACKING TEASER */}
      {/* ============================================ */}
      <section className="section-pad bg-bg">
        <div className="container-max">
          <div className="bg-gradient-to-r from-card to-card/50 rounded-2xl border border-border p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Track Your Container</h2>
              <p className="text-slate-500 mb-6">
                Enter your container or order number to see real-time tracking.
                Know exactly where your vehicle is at every step.
              </p>
              <Link href="/track" className="text-white btn-accent px-8 py-3 rounded-xl text-white font-bold inline-block">
                Track Now →
              </Link>
            </div>
            <div className="text-8xl">🚢</div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* CTA SECTION */}
      {/* ============================================ */}
      <section className="section-pad bg-gradient-to-br from-red-50 via-bg to-bg">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Ready to Source Your Next Vehicle?</h2>
          <p className="text-slate-500 text-lg mb-8 max-w-2xl mx-auto">
            Get a free quote today. Tell us what you need and we will find it, inspect it, and ship it.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href={`https://wa.me/${CONFIG.whatsappRaw}?text=Hi%20MustDone%20Auto,%20I%20would%20like%20a%20quote%20for%20a%20vehicle`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white btn-accent px-8 py-4 rounded-xl text-white font-bold text-lg"
            >
              💬 WhatsApp Us
            </a>
            <Link href="/quote" className="px-8 py-4 rounded-xl border border-border bg-card hover:border-accent transition-colors text-slate-900 font-bold text-lg">
              📝 Request Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
